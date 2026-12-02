"use client";

import { useState } from "react";
import Link from "next/link";
import { GLOSSARY_GROUPS } from "./terms";
import type { GlossaryTerm } from "./terms";

export default function GlossaryClient() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const matches = (term: GlossaryTerm) =>
    q === "" ||
    term.name.toLowerCase().includes(q) ||
    term.definition.toLowerCase().includes(q);

  const visibleGroups = GLOSSARY_GROUPS.map((group) => ({
    ...group,
    terms: group.terms.filter(matches),
  })).filter((group) => group.terms.length > 0);

  const visibleCount = visibleGroups.reduce(
    (count, group) => count + group.terms.length,
    0,
  );

  // A–Z bar: one entry per letter that starts at least one term,
  // anchored to the first term with that letter.
  const firstTermByLetter = new Map<string, GlossaryTerm>();
  for (const group of GLOSSARY_GROUPS) {
    for (const term of group.terms) {
      const letter = term.name.charAt(0).toUpperCase();
      if (!firstTermByLetter.has(letter)) {
        firstTermByLetter.set(letter, term);
      }
    }
  }
  const letters = Array.from(firstTermByLetter.keys()).sort();

  return (
    <>
      <div className="edu-gloss-tools">
        <input
          className="edu-gloss-search"
          type="search"
          placeholder="Search the glossary"
          aria-label="Search the glossary"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <nav className="edu-gloss-az" aria-label="Jump to a letter">
          {letters.map((letter) => (
            <a
              key={letter}
              href={`#term-${firstTermByLetter.get(letter)?.slug}`}
            >
              {letter}
            </a>
          ))}
        </nav>
      </div>

      {visibleGroups.map((group) => (
        <section key={group.id} className="edu-gloss-group" id={group.id}>
          <h2>{group.heading}</h2>
          {group.source ? (
            <p className="edu-term-confuse">Sources: {group.source}</p>
          ) : null}
          {group.terms.map((term) => (
            <article
              key={term.slug}
              className="edu-term"
              id={`term-${term.slug}`}
            >
              <div className="edu-term-name">
                {term.name}
                {term.forhemitTerm ? (
                  <span className="edu-term-tag">(Forhemit term)</span>
                ) : null}
              </div>
              <p className="edu-term-def">{term.definition}</p>
              {term.confusion ? (
                <p className="edu-term-confuse">
                  Not to confuse with: {term.confusion}
                </p>
              ) : null}
              {term.lesson ? (
                <p className="edu-term-lesson">
                  Defined in:{" "}
                  <Link href={term.lesson.href}>{term.lesson.label}</Link>
                </p>
              ) : null}
            </article>
          ))}
        </section>
      ))}

      {visibleCount === 0 ? (
        <p className="edu-gloss-none">
          No glossary term matches that search.
        </p>
      ) : null}
    </>
  );
}
