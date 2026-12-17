import type React from "react";
import {
  BoardSection,
  FaqSection,
  FeaturesSection,
  FinalCta,
  HeroFooter,
  HeroIntro,
  HeroStrip,
  HeroTopBar,
  HowItWorksSection,
  NightSection,
} from "./HeroSections";
import "./hero.css";

/**
 * Public landing page. Rendered to static HTML at build time
 * (scripts/prerender.mjs), so keep it free of browser-only APIs.
 */
export const HeroView: React.FC = () => {
  return (
    <div className="hero">
      <HeroTopBar />
      <HeroIntro />
      <HeroStrip />
      <HowItWorksSection />
      <BoardSection />
      <FeaturesSection />
      <NightSection />
      <FaqSection />
      <FinalCta />
      <HeroFooter />
    </div>
  );
};
