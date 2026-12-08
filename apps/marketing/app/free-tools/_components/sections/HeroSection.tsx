"use client";

export function HeroSection() {
  return (
    <section
      data-module="free-tools-hero"
      className="bg-ground py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12">
        <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
          Free tools
        </p>
        <h1 className="mt-4 max-w-prose font-body text-section font-semibold leading-tight tracking-headline text-dsink">
          Free tools for selling your business to your employees
        </h1>
        <p className="mt-6 max-w-prose font-body text-lede leading-relaxed text-bodytext">
          Every tool and resource here is free and needs no signup. Start with
          the numbers, the fit, and the reading — in the open, before any
          conversation with us.
        </p>
      </div>
    </section>
  );
}
