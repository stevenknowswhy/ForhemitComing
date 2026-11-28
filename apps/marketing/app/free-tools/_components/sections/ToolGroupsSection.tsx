"use client";

import Link from "next/link";
import { toolGroups } from "../../_data/tools";

export function ToolGroupsSection() {
  return (
    <>
      {toolGroups.map((group) => (
        <section key={group.id} className="ft-section" id={group.id}>
          <div className="container">
            <h2 className="ft-group-title">{group.title}</h2>
            <p className="ft-group-intro">{group.intro}</p>
            <div className="ft-grid">
              {group.cards.map((card) => (
                <Link key={card.href} href={card.href} className="ft-card">
                  <h3 className="ft-card-name">{card.name}</h3>
                  <p className="ft-card-promise">{card.promise}</p>
                  <span className="ft-card-arrow" aria-hidden="true">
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
