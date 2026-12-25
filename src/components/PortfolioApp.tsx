import React from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./hero/HeroSection";
import { CaseStudiesSection } from "./projects/CaseStudiesSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { SkillsSection } from "./sections/SkillsSection";
import { EducationCommunitySection } from "./sections/EducationCommunitySection";
import { ContactSection } from "./sections/ContactSection";
import { Footer } from "./Footer";
import { BackToTopButton } from "./BackToTopButton";

export function PortfolioApp() {
  return (
    <div className="min-h-dvh bg-[var(--bg-paper)]">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <CaseStudiesSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationCommunitySection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
}
