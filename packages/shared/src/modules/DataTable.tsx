import { Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type { DataTableProps, ModuleBackground, ModuleSpacing, ModuleWidth } from "./types";

/**
 * A ruled data table (D133): the Managed tier key as a mini-table with
 * the ruled EBITDA boundaries. Hairline rows, tabular figures (D40),
 * the last column right-aligned where the content file's values are
 * prices. On narrow screens the table scrolls inside its own region
 * rather than widening the page.
 */
export function DataTable({
  id,
  background = "ground",
  spacing,
  width,
  props,
}: {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  width?: ModuleWidth;
  props: DataTableProps;
}) {
  return (
    <ModuleShell id={id} background={background} spacing={spacing} width={width}>
      <div data-reveal className="max-w-prose">
        {props.eyebrow && <Eyebrow>{props.eyebrow}</Eyebrow>}
        {props.heading && <SectionHeading>{props.heading}</SectionHeading>}
        {props.lede && (
          <p className="mt-6 font-body text-lede leading-relaxed text-bodytext">
            {props.lede}
          </p>
        )}
      </div>
      <div data-reveal className="mt-10 max-w-prose overflow-x-auto">
        <table className="w-full border-collapse font-body text-copy">
          <thead>
            <tr>
              {props.columns.map((c, i) => (
                <th
                  key={i}
                  scope="col"
                  className={`border-b-2 border-linestrong py-3 pr-4 text-left font-semibold text-dsink ${
                    i === props.columns.length - 1 ? "pr-0 text-right" : ""
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {props.rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={`border-b border-line py-3 pr-4 tabular-nums text-bodytext ${
                      c === row.length - 1 ? "pr-0 text-right font-semibold text-dsink" : ""
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {props.note && (
        <p className="mt-6 max-w-prose font-body text-small leading-relaxed text-dsmuted">
          {props.note}
        </p>
      )}
      {props.paragraphs?.map((p, i) => (
        <p
          key={i}
          className="mt-6 max-w-prose font-body text-copy leading-relaxed text-bodytext"
          data-reveal
        >
          {p}
        </p>
      ))}
    </ModuleShell>
  );
}
