"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { trackEvent } from "@forhemit/shared/lib/analytics";

const PROMPT_URL = "/prompts/esop-feasibility.txt";

export function AssessPageClient() {
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(PROMPT_URL);
      const text = await res.text();
      await navigator.clipboard.writeText(text);
      // The copy is the top-of-funnel conversion on this page: the visitor
      // takes the prompt into their own AI assistant from here, so this is
      // the last event we can observe. Fire it on success only.
      track("assessment_prompt_copied");
      trackEvent("assessment_prompt_copied");
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback: open the prompt page so user can manually copy
      window.open(PROMPT_URL, "_blank");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <main
      id="main"
      tabIndex={-1}
      data-module="assess"
      className="bg-ground font-body text-dsink"
    >
      <div className="mx-auto w-full max-w-panel px-5 py-16 text-center sm:px-8 sm:py-24">
        {/* Brand label */}
        <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
          Forhemit
        </p>

        {/* Headline */}
        <h1 className="mt-4 font-body text-section font-semibold leading-tight tracking-headline text-dsink">
          ESOP Feasibility Assessment
        </h1>

        {/* Subhead */}
        <p className="mt-5 font-body text-lede leading-relaxed text-bodytext">
          Copy the prompt below and paste it into any AI assistant
          — ChatGPT, Claude, Gemini, or others. The AI will walk you through a
          15–20 minute assessment and produce a personalised feasibility report
          you can share with your CPA or attorney.
        </p>

        {/* Copy Button */}
        <div className="mt-10">
          <button
            type="button"
            onClick={handleCopy}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-token bg-actionbg px-8 py-4 font-body text-copy font-semibold text-onaction transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action disabled:cursor-wait disabled:opacity-60"
          >
            {copied ? (
              <>
                <CheckIcon /> Copied to Clipboard
              </>
            ) : loading ? (
              "Loading…"
            ) : (
              <>
                <CopyIcon /> Copy Prompt
              </>
            )}
          </button>
          <span role="status" aria-live="polite" className="sr-only">
            {copied
              ? "Prompt copied to clipboard."
              : loading
                ? "Loading prompt..."
                : ""}
          </span>
        </div>

        {/* View link */}
        <p className="mt-5 font-body text-caption text-dsmuted">
          or{" "}
          <Link
            href={PROMPT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-action underline underline-offset-4 hover:opacity-80"
          >
            view the full prompt text
          </Link>{" "}
          before copying
        </p>

        {/* How it works */}
        <section
          aria-labelledby="assess-how-heading"
          className="mt-12 border-t border-line pt-10 text-left"
        >
          <h2
            id="assess-how-heading"
            className="text-center font-body text-subhead font-semibold tracking-headline text-dsink"
          >
            How It Works
          </h2>

          <ol className="mt-6 flex list-none flex-col gap-5 p-0">
            {steps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-4 font-body text-small leading-relaxed text-bodytext"
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-actionbg text-caption font-semibold text-onaction"
                >
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Disclaimers */}
        <p className="mt-12 border-t border-line pt-6 font-body text-caption leading-relaxed text-dsmuted">
          This tool produces AI-generated estimates based on your inputs. It is
          not financial, tax, or legal advice. All figures require independent
          appraisal and professional review. Large language models make mistakes
          — do not make financial decisions based solely on this output.
        </p>

        <p className="mt-4 font-body text-caption text-dsmuted">
          Forhemit Transition Stewardship · California Public Benefit
          Corporation ·{" "}
          <a
            href="https://forhemit.com"
            className="text-action underline underline-offset-4 hover:opacity-80"
          >
            forhemit.com
          </a>
        </p>
      </div>
    </main>
  );
}

/* ── Step content ── */
const steps = [
  "Click the button above to copy the full prompt to your clipboard.",
  "Open any AI assistant — ChatGPT, Claude, Gemini, or others — and paste the prompt.",
  "Answer the questions one at a time. The AI gives you colour-coded feedback after each answer.",
  "At the end, you'll receive a personalised feasibility report with your estimated proceeds, tax analysis, and a one-page summary you can share with your advisors.",
];

/* ── Inline SVG icons (no extra dependency) ── */

function CopyIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
