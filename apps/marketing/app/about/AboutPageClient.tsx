"use client";

import { useGlobalScrollReveal } from "@forhemit/shared/hooks/useIntersectionObserver";
import "./about-page.css";
import "./ink.css";

// Section components
import { HeroSection } from "./_components/sections/HeroSection";
import { MissionSection } from "./_components/sections/MissionSection";
import { EvolutionSection } from "./_components/sections/EvolutionSection";
import { TeamSection } from "./_components/sections/TeamSection";
import { WhyWeExistSection } from "./_components/sections/WhyWeExistSection";
import { PBCSection } from "./_components/sections/PBCSection";
import { FAQSection } from "./_components/sections/FAQSection";
import { CTASection } from "./_components/sections/CTASection";

export function AboutPageClient() {
  // Initialize scroll reveal animations
  useGlobalScrollReveal();

  return (
    <div className="about-wrapper">
      <div className="about-background"></div>

      <main id="main" tabIndex={-1} className="about-main">
        <HeroSection />
        <PBCSection />
        <MissionSection />
        {/* Evolution timeline reconnected (Graphify ruling D2 C, 2026-11-29;
            placement after Mission, before Team, as proposed on the card). */}
        <EvolutionSection />
        <TeamSection />
        <WhyWeExistSection />
        <FAQSection />
        <CTASection />
      </main>
    </div>
  );
}
