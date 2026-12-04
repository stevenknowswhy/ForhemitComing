import { Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type {
  LinkGroupsProps,
  ModuleBackground,
  ModuleSpacing,
  ModuleWidth,
} from "./types";

/**
 * Grouped, ruled link lists — the human sitemap's body (D206). Each
 * group is a subhead over a hairline-ruled list of text links (the deep
 * companion, underlined on hover only, D22). The groups themselves are
 * content: the /sitemap page builds them from the same route inventory
 * the XML sitemap is generated from (D247).
 */
export function LinkGroups({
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
  props: LinkGroupsProps;
}) {
  return (
    <ModuleShell id={id} background={background} spacing={spacing} width={width}>
      <div data-reveal>
        {props.eyebrow && <Eyebrow>{props.eyebrow}</Eyebrow>}
        {props.heading && <SectionHeading>{props.heading}</SectionHeading>}
        {props.lede && (
          <p className="mt-5 max-w-prose font-body text-lede leading-relaxed text-bodytext">
            {props.lede}
          </p>
        )}
        <div className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {props.groups.map((group) => (
            <div key={group.heading}>
              <h3 className="font-body text-subhead font-semibold tracking-headline text-dsink">
                {group.heading}
              </h3>
              <ul className="mt-5 list-none p-0">
                {group.links.map((link) => (
                  <li key={link.href} className="border-t border-linelight">
                    <a
                      href={link.href}
                      className="block py-2.5 font-body text-copy text-action underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </ModuleShell>
  );
}
