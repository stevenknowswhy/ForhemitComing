"use client";

import Link from "next/link";
import { toolGroups } from "../../_data/tools";

export function ToolGroupsSection() {
  return (
    <>
      {toolGroups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          data-module={`free-tools-${group.id}`}
          className="border-t border-line bg-ground py-14 sm:py-20"
        >
          <div className="mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12">
            <h2 className="font-body text-subhead font-semibold leading-tight tracking-headline text-dsink sm:text-section">
              {group.title}
            </h2>
            <p className="mt-4 max-w-prose font-body text-copy leading-relaxed text-bodytext">
              {group.intro}
            </p>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.cards.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-token border border-line bg-surface p-6 text-left transition-colors hover:border-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
                >
                  <div>
                    <h3 className="font-body text-lede font-semibold leading-snug text-dsink group-hover:text-action">
                      {card.name}
                    </h3>
                    <p className="mt-3 font-body text-small leading-relaxed text-bodytext">
                      {card.promise}
                    </p>
                  </div>
                  <span
                    className="mt-6 inline-block font-body text-copy font-semibold text-action"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
