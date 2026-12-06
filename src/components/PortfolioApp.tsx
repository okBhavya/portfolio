"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUp } from "lucide-react";
import type { CaseStudyItem } from "@/data/projects";
import { Navbar } from "./Navbar";
import { HeroSection } from "./hero/HeroSection";
import { ValuePillarsSection } from "./sections/ValuePillarsSection";
import { CaseStudiesSection } from "./projects/CaseStudiesSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { PlaybookSection } from "./sections/PlaybookSection";
import { EducationCommunitySection } from "./sections/EducationCommunitySection";
import { PlaygroundSection } from "./playground/PlaygroundSection";
import { ContactSection } from "./sections/ContactSection";
import { Footer } from "./Footer";

const LazyProjectModal = dynamic(
  () => import("./projects/ProjectModal").then((mod) => mod.ProjectModal),
  { ssr: false }
);

export function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<CaseStudyItem | null>(
    null
  );
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-dvh bg-[var(--bg-paper)]">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <ValuePillarsSection />
        <CaseStudiesSection onOpenProject={setSelectedProject} />
        <ExperienceSection onOpenProject={setSelectedProject} />
        <PlaybookSection onOpenProject={setSelectedProject} />
        <EducationCommunitySection />
        <PlaygroundSection />
        <ContactSection />
      </main>
      <Footer />

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        className={`fixed right-4 bottom-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-ink)]/70 bg-[var(--bg-surface)]/55 text-[var(--ink-primary)] backdrop-blur-md shadow-[var(--shadow-card)] transition-[transform,opacity,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[var(--bg-surface)]/85 sm:right-6 sm:bottom-6 ${
          showBackToTop
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>

      {selectedProject && (
        <LazyProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
