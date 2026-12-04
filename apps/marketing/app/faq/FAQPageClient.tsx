"use client";

import { useGlobalScrollReveal } from "@forhemit/shared/hooks/useIntersectionObserver";
import "../styles/legacy-about.css";
import "@forhemit/shared/styles/faq-page.css";
import "./ink.css";

import {
  HeroSection,
  FAQSections,
  CTASection,
} from "./_components/sections";

export function FAQPageClient() {
  useGlobalScrollReveal();

  return (
    <div className="about-wrapper">
      <div className="about-background"></div>

      <main id="main" tabIndex={-1} className="about-main">
        <HeroSection />
        <FAQSections />
        <CTASection />
      </main>
    </div>
  );
}
