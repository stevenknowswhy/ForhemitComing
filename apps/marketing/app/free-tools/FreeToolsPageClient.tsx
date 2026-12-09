"use client";

import {
  HeroSection,
  ToolGroupsSection,
  UpcomingSection,
  CTASection,
} from "./_components/sections";

export function FreeToolsPageClient() {
  return (
    <main
      id="main"
      tabIndex={-1}
      data-module="free-tools"
      className="bg-ground font-body text-dsink"
    >
      <HeroSection />
      <ToolGroupsSection />
      <UpcomingSection />
      <CTASection />
    </main>
  );
}
