"use client";

import { useGlobalScrollReveal } from "@forhemit/shared/hooks/useIntersectionObserver";
import "../styles/legacy-about.css";
import "./free-tools.css";

import {
  HeroSection,
  ToolGroupsSection,
  UpcomingSection,
  CTASection,
} from "./_components/sections";

export function FreeToolsPageClient() {
  useGlobalScrollReveal();

  return (
    <div className="about-wrapper">
      <div className="about-background"></div>

      <main id="main" tabIndex={-1} className="about-main">
        <HeroSection />
        <ToolGroupsSection />
        <UpcomingSection />
        <CTASection />
      </main>
    </div>
  );
}
