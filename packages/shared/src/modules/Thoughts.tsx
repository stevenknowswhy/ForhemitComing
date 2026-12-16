import Image from "next/image";
import { ChevronLink, Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type { ModuleBackground, ModuleSpacing, ModuleWidth, ThoughtsProps } from "./types";

/**
 * The owner's-thoughts section (Stefano's ruling, 2026-12-03): each
 * thought is its own row with a framed photograph opposite the text,
 * alternating sides row by row — text | photo, photo | text,
 * text | photo (D47's 60/40 split, text leading in measure). On
 * mobile the rows stack in that same alternating visual order, so a
 * photo-first row shows its photo above its text.
 *
 * Motion: rows fade-rise in through the shared [data-reveal] system
 * (ModuleShell's observer, D183), and on wide screens each row is
 * sticky — as you scroll, the next row folds in over the previous
 * one, which stays pinned beneath it (the fold-over). The pin offset
 * is the header-height token (top-header): since the site header
 * became sticky (Stefano's ruling, 2026-12-03, overriding D55), a
 * pinned row parks directly beneath the bar instead of sliding
 * under it. The photo
 * carries a subtle scroll-driven parallax shift (.thought-photo in
 * modules.css). Both honour prefers-reduced-motion (D193).
 *
 * Mobile compromise: sticky is desktop-only (makena breakpoint up).
 * A stacked mobile row — text block plus a 4/3.4 photo — is taller
 * than a phone viewport, so pinning it would trap its lower half
 * off-screen; mobile rows instead scroll normally and keep the
 * parallax photo shift and the fade-rise reveal.
 */
export function Thoughts({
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
  props: ThoughtsProps;
}) {
  return (
    <ModuleShell id={id} background={background} spacing={spacing} width={width}>
      <div data-reveal className="max-w-prose">
        {props.eyebrow && <Eyebrow>{props.eyebrow}</Eyebrow>}
        {props.heading && <SectionHeading>{props.heading}</SectionHeading>}
      </div>

      <div className="mt-10">
        {props.thoughts.map((t, i) => {
          const flipped = i % 2 === 1;
          return (
            <article
              key={i}
              data-reveal
              className="border-t border-line bg-ground py-10 shadow-md makena:sticky makena:top-header makena:py-12"
            >
              <div className="grid items-start gap-10 makena:grid-cols-5 makena:gap-14">
                <div className={flipped ? "order-2 makena:col-span-3" : "makena:col-span-3"}>
                  <p className="font-body text-lede font-semibold leading-snug text-dsink">
                    {t.lead}
                  </p>
                  <p className="mt-3 font-body text-copy leading-relaxed text-bodytext">
                    {t.body}
                  </p>
                </div>
                <figure className={flipped ? "order-1 makena:col-span-2" : "makena:col-span-2"}>
                  <div className="thought-photo overflow-hidden bg-white p-3 shadow-sm">
                    <div className="relative aspect-[4/3.4] w-full">
                      <Image
                        src={t.image.src}
                        alt={t.image.alt}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </figure>
              </div>
            </article>
          );
        })}
      </div>

      {props.link && (
        <div data-reveal>
          <ChevronLink label={props.link.label} href={props.link.href} />
        </div>
      )}
    </ModuleShell>
  );
}
