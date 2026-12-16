import Image from "next/image";
import { ChevronLink, Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type { ModuleBackground, ModuleSpacing, ModuleWidth, ProseProps } from "./types";

/**
 * Statement prose (D102, D114): optional eyebrow and heading (a module
 * can open bare), a lede, plain paragraphs, or the owner's-thoughts
 * pattern — a bold sans lead-in followed by its paragraph (D39). An
 * optional framed photograph splits 60/40 with the text leading (D47);
 * on pale bands the frame is white (D177).
 */
export function Prose({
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
  props: ProseProps;
}) {
  const text = (
    <>
      {props.eyebrow && <Eyebrow>{props.eyebrow}</Eyebrow>}
      {props.heading && (
        <SectionHeading align={props.align ?? "left"}>{props.heading}</SectionHeading>
      )}
      {props.lede && (
        <p className="mt-6 font-body text-lede leading-relaxed text-bodytext">
          {props.lede}
        </p>
      )}
      {props.paragraphs?.map((p, i) => (
        <p key={i} className="mt-6 font-body text-copy leading-relaxed text-bodytext">
          {p}
        </p>
      ))}
      {props.thoughts && (
        <div className="mt-4">
          {props.thoughts.map((t, i) => (
            <div key={i} data-reveal className="mt-10 first:mt-6">
              <p className="font-body text-lede font-semibold leading-snug text-dsink">
                {t.lead}
              </p>
              <p className="mt-3 font-body text-copy leading-relaxed text-bodytext">
                {t.body}
              </p>
            </div>
          ))}
        </div>
      )}
      {props.link && <ChevronLink label={props.link.label} href={props.link.href} />}
    </>
  );

  return (
    <ModuleShell id={id} background={background} spacing={spacing} width={width}>
      {props.image ? (
        <div className="grid items-start gap-10 makena:grid-cols-5 makena:gap-14">
          <div className="makena:col-span-3" data-reveal>
            {text}
          </div>
          <figure className="makena:col-span-2" data-reveal>
            <div className="bg-white p-3 shadow-sm">
              <div className="relative aspect-[4/3.4] w-full">
                <Image
                  src={props.image.src}
                  alt={props.image.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className={`object-cover ${
                    props.image.focal === "top" ? "object-top" : ""
                  }`}
                />
              </div>
            </div>
          </figure>
        </div>
      ) : (
        <div data-reveal className="max-w-prose">
          {text}
        </div>
      )}
    </ModuleShell>
  );
}
