import Link from "next/link";

/**
 * Ink homepage footer (prototype translation). The id="professionals"
 * anchor moved to the real For Professionals section in HomeInkSections
 * (D1 A, Phase 1); the nav and hero CTAs route there now.
 */
export function HomeInkFooter() {
  return (
    <footer className="ink-footer">
      <div className="ink-wrap">
        <div className="ink-footer-row">
          <Link className="ink-wordmark" href="/">
            FORHEMIT
          </Link>
          <nav className="ink-footer-nav" aria-label="Footer">
            <Link href="/#how">How it works</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/#professionals">For Professionals</Link>
            <Link href="/#about">About</Link>
          </nav>
        </div>
        <div className="ink-footer-meta">
          <a href="tel:+15104054330">(510) 405-4330</a>
          <a href="mailto:Stefano.stokes@forhemit.com">Stefano.stokes@forhemit.com</a>
          <span>Employee-ownership transitions, done in the open.</span>
        </div>
      </div>
    </footer>
  );
}
