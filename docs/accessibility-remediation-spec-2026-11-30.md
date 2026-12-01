# Forhemit.com — Accessibility Remediation Specification

**Date:** 2026-11-30 · **Status:** Spec PR only — no code changes in this PR.
**Source audit:** `~/workspace/forhemit-a11y-2026-11-30/REPORT.html` (live crawl of 14 routes + rendered-DOM keyboard testing, 2026-11-30).
**Owner direction:** Stefano, 2026-11-30 — "build a spec PR first, let's fix everything everywhere we can."

## 1. Conformance target — read this first

- **Legal-baseline floor:** WCAG 2.0 Level AA (the standard the Revised Section 508 Standards incorporate by reference; still 2.0 as of 2026).
- **Build target:** WCAG 2.1 / 2.2 Level AA where it does not conflict with 2.0 AA.
- Forhemit is a private business; Section 508 and ADA Title II do not legally compel it. This spec holds the site to that bar voluntarily. Do not overstate the law in any public copy, and do not publish a conformance claim (or VPAT "Supports") until the §9 verification gate has actually been run.
- **Hard rules:** native HTML semantics first; ARIA only per the APG pattern; **no accessibility overlay widgets, ever**; every fix is a source-level change; no visual redesign beyond what a fix requires (ink design system, tokens, and ruled copy stay intact except the two text corrections explicitly specified in §6 and §7).

## 2. Findings covered

Baseline verdict: Partially Supports — Critical 0 / Serious 7 (A11Y-01…07) / Moderate 5 (A11Y-08…12). A second pass on 2026-11-30 (all 25 sitemap routes crawled; measured contrast from the shipped CSS; live checks of the hero video, /faq, Check modal steps 2–7, /opt-in, /blog + one essay, /pricing tables, and the Legal modal's Accessibility tab) added A11Y-13…16 and the measured contrast table in §7.3, and cleared several suspected issues (§11). Every finding is in scope. Implementation is sequenced into PRs A–E in §10; each PR is built from fresh `main` after the previous merge (snapshot pushes replace whole files — never stage from a pre-merge fetch).

## 3. PR A — Shared chrome: skip link, landmarks, focus (A11Y-01, 02, 07, 08)

Applies to the shared layout / SiteHeader / SiteFooter used by all marketing, legal, and utility routes, and to the homepage's own ink chrome. Ruled exceptions (/coming-soon, /admin*, /pricing/one-pager) get the skip link and focus style but keep their chrome exemptions.

1. **Skip link (2.4.1 Bypass Blocks, A).** First focusable element in the DOM on every page:
   ```html
   <a class="skip-link" href="#main">Skip to main content</a>
   ```
   Visually hidden until focused, then fully visible with the §3.3 focus style. Target is the page's single `<main id="main" tabindex="-1">`.
2. **Landmarks (1.3.1 Info & Relationships, A; 2.4.6, AA).** Exactly one `<header>`, one `<main>`, one `<footer>` per page, exposed as banner / main / contentinfo. Today the rendered tree shows no banner or contentinfo on any tested page and `<main>` is missing on /, /contact, /pricing, and /free-tools/cost-calculator. Convert the header/footer wrapper elements to semantic elements (or add the equivalent roles only if element conversion is impossible in the component). Every `<nav>` keeps a unique accessible name (current names — Main, For Owners, Professionals, Resources, Company, Social — are good; keep them).
3. **Focus visible (2.4.7 Focus Visible, AA; 1.4.11 Non-text Contrast, AA — 2.1).** One global `:focus-visible` style: outline ≥ 2px, offset ≥ 2px, contrast ≥ 3:1 against both the dark ink surfaces and the paper surfaces (a dual-tone outline — light core + dark edge, or the reverse — is the accepted way to pass on both). Must replace: the thin dark outline on the dark pill nav; the missing outline on initial focus inside the Legal and 2-Minute Check dialogs. Any element receiving programmatic focus must be scrolled into view (fix: /contact Message field receives focus without scrolling into view).
4. **Homepage footer parity (3.2.3 Consistent Navigation, AA; A11Y-08).** Homepage footer gains the same Sitemap and Legal modal triggers as every other page.

**Acceptance:** Tab from the top of /, /pricing, /contact, /assess, calculator lands on the skip link first; activating it moves focus to main. Accessibility tree shows exactly 1 banner, 1 main, 1 contentinfo, 1 h1 per page. Focus indicator is clearly visible on the dark pill, on paper, and on gold buttons, verified by screenshot at 100% and 200%.

## 4. PR B — Dialog component: Sitemap, Legal, 2-Minute Check / AssessmentCta (A11Y-03, 09, 11)

One shared dialog implementation; all three modals consume it. Full APG dialog (modal) contract:

- `role="dialog" aria-modal="true"` and an accessible name via `aria-labelledby` pointing at the dialog heading (verify `aria-modal` in code — it was not verifiable from the rendered tree, A11Y-11).
- On open: focus moves to the first focusable element **or** the dialog container, with a visible focus indicator (today Legal/Check show no distinct outline on open).
- **Close button is in the tab order** — today the Close × of all three modals is never reached by Tab. This is the headline fix.
- Focus trap **wraps** at both ends (today the Sitemap trap stalls on the first/last link). Tab from the last element goes to the first; Shift+Tab from the first goes to the last (Close included in the cycle).
- Esc closes; on close, focus returns to the trigger element. (Both already work — do not regress them.)
- Background page is inert / not reachable by Tab or AT virtual navigation while open.
- Sitemap dialog: remove the duplicate heading — two h2s named "Sitemap" today (A11Y-09). One heading, serving as the `aria-labelledby` target.
- Legal dialog tabs (Privacy / Terms / Accessibility) implement the APG tabs pattern: `role="tablist/tab/tabpanel"`, `aria-selected` in sync, arrow-key navigation between tabs (Tab moves into/out of the tablist once).
- **Check modal option state (A11Y-14; 1.4.1 Use of Color, A; 4.1.2, A).** All 7 steps use plain `<button>` options whose selected state is conveyed only visually (peach background / orange text) — no `aria-pressed`/checked in the tree, and hover on an unselected option produces the same peach highlight, so hover and selected are indistinguishable even visually. Apply the same fix as the calculator (§6.1): radiogroup semantics or `aria-pressed` in sync, and a selected style that differs from hover. (The /blog audience filter already does this correctly with `[pressed]` — reuse that pattern.)

**Acceptance:** keyboard-only script passes for each modal: open → Close reachable by Tab → trap wraps both ways → Esc closes → focus back on trigger with visible outline. NVDA browse mode cannot read the page behind an open modal.

## 5. PR C — Contact form (A11Y-04)

WCAG 1.3.1 (A), 3.3.1 Error Identification (A), 3.3.2 Labels or Instructions (A), 4.1.2 (A), 3.3.3 Error Suggestion (AA), 3.3.4 (AA, legal/financial — n/a but follow the pattern).

1. **Every field gets a persistent, visible `<label>`** programmatically associated (`<label for>` + matching `id`). Placeholder text remains allowed as a hint but is never the label. Fields: How can we help you? (combobox), Area of Interest, First name, Last name, Email, Phone, Company, Message. Required state in the label text / `aria-required`, not color alone.
2. **No field is flagged invalid before the user interacts with it.** Today the first combobox is `[invalid]` on load with no error text. Remove the on-load invalid state.
3. **Errors:** on submit/review with missing or malformed data — error text in words (not color/icon alone), tied to the field with `aria-describedby`, `aria-invalid="true"` only then; an error summary at the top of the form receives focus and is announced (`role="alert"` or focus to summary); each error suggests the correction where the format is known (e.g. email).
4. **Progressive disclosure:** fields hidden until a category is chosen must be hidden from *both* paint and the accessibility tree (`hidden` / conditional render), never present-in-tree-but-invisible as today. When they appear, the change is not a focus theft — focus stays on the combobox.
5. **Instruction fix (A11Y-10):** page copy tells users to choose 'Just a question' — no such option exists. Change the instruction to name the actual option ("General Inquiry").
6. Disabled "Review Message" button: keep the disabled-until-valid pattern only if the reason is conveyed; preferred — button always enabled, validation on activate per §5.3.
7. **Autocomplete (1.3.5 Identify Input Purpose, AA — WCAG 2.1).** First name `autocomplete="given-name"`, Last name `family-name`, Email `email`, Phone `tel`, Company `organization`. (The /opt-in forms already label correctly — see §11 — but get the same autocomplete tokens.)

**Acceptance:** NVDA/JAWS/VoiceOver announce label + required + error for every field; keyboard-only completion of the whole form including correcting a deliberate email error; no invalid state on first load.

## 6. PR D — Cost Calculator, /free-tools/cost-calculator (A11Y-05)

1. **Choice groups become radiogroups.** Each gate's single-choice group (value band, EBITDA band, employees, structure, §1042 election, state is already a listbox — keep, basis) is a `<fieldset>`/radiogroup with a `<legend>`/group label equal to the visible question, real `<input type="radio">` (visually styled as today) or buttons with `aria-pressed` kept in sync — radios preferred. Selection must be programmatically determinable; today it is conveyed only by a gold border (1.4.1 Use of Color, A) and the pre-selected defaults (20–50, C corporation, Yes — elect & reinvest, $0 basis) are invisible to AT.
2. **Labels match visible text.** Every control's accessible name = its visible label/question (2.5.3 Label in Name, A — 2.1). Today the slider's accessible name ("Estimated company value") differs from its visible question ("What might your company sell for?"). The exact-EBITDA spinbutton gets a real label, not placeholder-only.
3. **Gates:** moving between gates moves focus to the gate heading (with `tabindex="-1"`) and announces the step ("Step 2 of 5 — People"); auto-advance on selection (Gate 2 today) must also move focus predictably, never leave focus on a removed element. Progress is text, not only visual.
4. Results region: `aria-live="polite"` summary so computed outcomes are announced; figures also available as text/table, not only visual styling.

**Acceptance:** with a screen reader, at every gate the user can state what the question is, what is currently selected, and change it by keyboard; completing all 5 gates by keyboard alone yields announced results.

## 7. PR E — Four-Month Path month cards + site-wide sweep (A11Y-06, 12)

1. **Month cards become disclosures.** Each card is a `<button aria-expanded="false" aria-controls="…">` (or a heading containing that button) controlling its "WHAT HAPPENS" panel. Today they are generic [clickable] elements with no role/state (4.1.2, A; 2.1.1, A). Focus-expansion behavior may stay in addition, but state must be programmatic and operable with Enter/Space; only-one-open behavior keeps `aria-expanded` in sync.
2. **Copy correction:** collapsed cards say "Hover for details" — replace with "Select for details" (hover is not the only, or the primary, interaction anymore).
3. **Hero video (A11Y-13; 2.2.2 Pause, Stop, Hide, A; 2.3.3, AAA/best practice).** The homepage hero video is decorative (office-meeting mood scene; headline is HTML overlay) and is correctly `aria-hidden="true"`, `tabindex="-1"`, muted, with no captions needed for decorative content — but it autoplays, loops, and was still moving after 5+ seconds with **no pause/stop control**. Fix: pause control reachable by keyboard, **or** stop the motion after 5 seconds, **and** in all cases do not autoplay when `prefers-reduced-motion` is set (show the still frame). The semi-transparent blend with the still image noted in earlier QA is a visual issue, not an accessibility one — out of scope here.
4. **Contrast & perceivability sweep (A11Y-12) — measured 2026-11-30 from the shipped CSS; fix the named failures:**
   - 1.4.3 Contrast (Minimum, AA): normal text ≥ 4.5:1, large text ≥ 3:1. **Measured failures:** (a) gold CTA gradient — label `#231a04` on the gradient's darkest stop `#8a6a1f` = **3.41:1 FAIL** (mid stop `#bf953f` 6.21:1 and highlight `#f6e27a` 13.17:1 pass; the gradient must meet 4.5:1 at *every* stop behind text, so raise the darkest stop or darken-to-solid behind the label); (b) `--ink-paper-faint` (42% paper) on `--ink-bg` = **3.77:1** — fails wherever it carries normal-size text (footer/small print is the known usage); restrict it to large text/decorative or raise its alpha. **Measured passes (do not regress):** paper on ink-bg 16.91:1, paper-dim 8.99:1, ink-text on light-bg 14.11:1, text-dim on light 5.04:1, paper on accent-deep 8.36:1. **Borderline:** brass `#9A7540` on ink-bg = exactly 4.50:1 — treat any brass-as-text on light backgrounds (3.54:1) as a failure. **Suspect, measure in this PR:** /opt-in checkbox label titles render white on a very pale grey card and were hard to read in screenshots — measure and fix if below threshold (likely).
   - Essay heading order (A11Y-15; 1.3.1, A; 2.4.6, AA): article pages skip a level — e.g. /the-exit-crisis runs H1 → three H3s before any H2. Fix the essay template so body headings start at H2 and never skip. (Served HTML on marketing pages showed no skips; this is specific to the essay/article body template.)
   - /pricing tables: add row headers (`<th scope="row">`) to the first column of "The Managed fee, by tier." and "What the whole transition costs." tables — today a screen reader announces column headers only for those two (the comparison table already has row headers; all 8+ column headers already carry `scope` — keep).
   - 1.4.11 (2.1): UI components and focus indicators ≥ 3:1.
   - 1.4.10 Reflow (2.1, AA): no horizontal scroll at 320 CSS px / 400% zoom at 1280px — includes the /pricing 6-column table, still unverified at mobile width since the Nov 30 QA (give it a responsive/stacked treatment or a properly headed scroll region with a name).
   - 1.4.12 Text Spacing (2.1, AA): no clipped content with the standard spacing overrides.
   - 2.3.3 / 2.2.2 + `prefers-reduced-motion`: honor reduced-motion for any animation; no auto-moving content without pause.
   - 1.4.1: audit every place color alone carries meaning site-wide (status, selection, errors) — each gets a text/shape redundant cue.

**Acceptance:** cards announce name + expanded state and operate by keyboard; a contrast table (pairing, ratio, pass/fail) is attached to the PR; 400% reflow pass on /, /pricing, /four-month-path, calculator with screenshots.

## 7b. Accessibility Statement accuracy (A11Y-16 — Moderate)

The Legal modal's Accessibility tab carries a statement dated March 2026 claiming WCAG 2.1 AA as the goal plus keyboard navigation, screen-reader compatibility, sufficient colour contrast, alt text, and regular testing. Several of those are currently failing (this spec exists because of them), and the statement predates the current site. This is a representation risk, not a code defect: **when PRs A–E have merged and the §9 gate has run, update the statement** — date, what was tested, with which AT, and what (if anything) remains partial. Do not edit it before then, and do not strengthen its language in the interim.

## 8. Explicitly out of scope / do not do

- No overlay/accessibility-widget products. No `accessiBe`-style toolbars.
- No copy changes beyond §5.5 and §7.2. No fee, pricing, or claim changes.
- No redesign of the ink system; token value changes are allowed only to meet a measured contrast threshold and must be listed in the PR.
- /admin* is out of scope for this spec. PDFs and downloadable documents, if any are linked, get a separate document-accessibility pass (tagged PDF/UA) — do not claim they are covered here.

## 9. Verification gate — required before any conformance statement

Per implementation PR, and once more when A–E are all merged:

1. Automated: axe DevTools / Lighthouse on every changed route — zero critical/serious. (Necessary, not sufficient.)
2. Keyboard-only: full pass of header nav, both footer modals, Check modal, contact form (incl. error correction), calculator (all 5 gates), month cards. No traps, visible focus throughout.
3. Screen readers: NVDA + Firefox and VoiceOver + Safari at minimum; JAWS + Chrome for the final A–E gate. Task completion, not page reading: submit-ready contact form, completed calculator, modal open/close.
4. Zoom/reflow: 200% and 400% screenshots for changed routes.
5. Results recorded in the PR (tool versions, AT/browser pairs, pass/fail per item). Only after the final gate may anyone draft VPAT/ACR language, and every "Supports" must cite this testing.

## 10. Sequencing

| PR | Scope | Depends on |
|----|-------|-----------|
| Spec (this PR) | This document only | — |
| A | Chrome: skip link, landmarks, focus, homepage footer parity | Spec merged |
| B | Shared dialog component + 3 modals + Check-modal option state (A11Y-14) | A |
| C | Contact form + autocomplete (1.3.5) | A |
| D | Calculator radiogroups, labels, gate focus | A |
| E | Month cards + hero-video motion (A11Y-13) + measured contrast fixes (§7.4) + essay heading order (A11Y-15) + pricing row headers + reflow sweep; then Accessibility Statement update (A11Y-16) after the §9 gate | A |

A–E are separate PRs, each built from fresh `main`, each verified live after merge before the next begins. Do not batch them into one mega-PR.

## 11. Second-pass clearances — verified, do not "fix"

Checked 2026-11-30 and passing; regression-watch only:

- **/faq accordions are a model implementation:** all 18 questions are real `<button>`s inside `<h3>`s with regions, `aria-expanded` flips correctly, Enter/Space operate them. Use this component as the reference pattern for §7.1.
- **/opt-in (Communication Preferences) forms:** visible labels above every field (not placeholder-only) and real, labelled checkboxes whose checked state is programmatic. The model the Contact form should follow (contrast of its label titles is the one suspect — §7.4).
- **/blog audience filter:** buttons expose `[pressed]` correctly — the reference pattern for §4 / §6.1.
- **Tables:** every `<th>` found carries `scope`; the Self Guided vs Managed table has both column and row headers.
- **Site-wide crawl (25 sitemap routes):** no iframes, no PDF links, no duplicate IDs, no positive `tabindex`, no images missing `alt`, and alt text is descriptive (e.g. "A founder in conversation with an advisor"), not filename junk.
- **Hero video treatment:** `aria-hidden`, `tabindex="-1"`, muted — correct for decorative media; its only defect is motion control (§7.3).
- **"Sort by" on /blog** renders as plain text, not a control — it is a label for the current order, not an inoperable widget; leave it unless a real sort control is added, in which case it follows §6.1.
