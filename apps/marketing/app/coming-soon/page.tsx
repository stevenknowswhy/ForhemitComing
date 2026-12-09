import type { Metadata } from "next";
import { Suspense } from "react";
import { ogMetadata } from "@/lib/og";
import "../styles/home-page.css";
import "./coming-soon.css";
import { ComingSoonGate } from "./ComingSoonGate";

const description =
  "Forhemit, a Public Benefit Corporation — 100% employee ownership succession for founder-led businesses.";

export const metadata: Metadata = {
  title: "Coming Soon",
  description,
  ...ogMetadata({
    file: "og-coming-soon.png",
    title: "Coming Soon",
    description,
    path: "/coming-soon",
  }),
};

function ComingSoonFallback() {
  return (
    <div className="home-wrapper">
      <div className="background-mesh"></div>
      <main id="main" tabIndex={-1} className="hero coming-soon-hero">
        <div className="container">
          <p className="coming-soon-text">Coming Soon</p>
          <h1 className="brand-title">FORHEMIT</h1>
          <p className="brand-corporation">A Public Benefit Corporation</p>
          <p className="brand-subtitle">STEWARDSHIP MANAGEMENT</p>
          <div className="coming-soon-divider"></div>
          <p className="coming-soon-message">Loading…</p>
        </div>
      </main>
    </div>
  );
}

export default function ComingSoonPage() {
  return (
    <Suspense fallback={<ComingSoonFallback />}>
      <ComingSoonGate />
    </Suspense>
  );
}
