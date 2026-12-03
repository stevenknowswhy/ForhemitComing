/**
 * The Forhemit wordmark (D63, D180): FORHEMIT set in the font — no logo
 * file — plus the monogram mark in a thin square, Makena-style. Colour
 * is inherited from the parent (white on the deep header bar, on-deep
 * in the footer).
 */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center border border-current font-body text-lg font-semibold"
      >
        F
      </span>
      <span className="font-body text-xl font-bold tracking-widest">
        FORHEMIT
      </span>
    </span>
  );
}
