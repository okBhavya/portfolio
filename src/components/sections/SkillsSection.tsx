"use client";

import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/skills";
import { projects, type ProjectItem } from "@/data/projects";
import { experiences } from "@/data/experience";
import { SectionReveal } from "@/components/SectionReveal";

interface SkillsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

function getAccentStyles(accent: SkillCategory["accent"]) {
  switch (accent) {
    case "forest":
      return {
        dot: "bg-[var(--accent-green)]",
        chip: "border-[var(--border-soft)] bg-[var(--accent-green-soft)]/55 text-[var(--ink-primary)]",
        label: "text-[var(--accent-green)]",
      };
    case "terracotta":
      return {
        dot: "bg-[var(--accent-orange)]",
        chip: "border-[var(--border-soft)] bg-[var(--accent-orange-soft)]/70 text-[var(--ink-primary)]",
        label: "text-[var(--accent-orange)]",
      };
    case "mustard":
      return {
        dot: "bg-[var(--accent-mustard)]",
        chip: "border-[var(--border-soft)] bg-[var(--accent-mustard-soft)]/65 text-[var(--ink-primary)]",
        label: "text-[var(--accent-mustard)]",
      };
    case "slate":
    default:
      return {
        dot: "bg-[var(--accent-blue)]",
        chip: "border-[var(--border-soft)] bg-[var(--accent-blue-soft)]/60 text-[var(--ink-primary)]",
        label: "text-[var(--accent-blue)]",
      };
  }
}

export const SkillsSection = React.memo(function SkillsSection({
  onOpenProject,
}: SkillsSectionProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="cv-deferred border-b-2 border-[var(--border-soft)] bg-[var(--bg-beige)]/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
              04 · Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="text-balance mt-1 font-serif-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
            >
              Tools I ship with
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Everything here backs a live project or internship below, so you can see where it was used at a glance.
            </p>
          </div>
        </SectionReveal>

        {/* Effortless 2x2 Scannable Stack Grid: zero hunting, direct 1-click project/experience links */}
        <div className="mt-9 grid items-stretch gap-5 md:grid-cols-2">
          {skillCategories.map((cat, idx) => {
            const tone = getAccentStyles(cat.accent);
            const matchedProjects = projects.filter((p) =>
              cat.usedInProjects.includes(p.id)
            );
            const matchedExperiences = experiences.filter((e) =>
              cat.usedInExperience.includes(e.id)
            );

            return (
              <SectionReveal
                key={cat.id}
                delay={idx * 0.04}
                className="flex"
              >
                <article className="ink-card flex h-full w-full flex-col justify-between rounded-3xl p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${tone.dot}`}
                      />
                      <h3 className="font-serif-display text-xl font-bold text-[var(--ink-primary)]">
                        {cat.title}
                      </h3>
                    </div>
                    <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                      {cat.subtitle}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${cat.title} tools`}>
                      {cat.tools.map((tool) => (
                        <li
                          key={tool}
                          className={`rounded-xl border px-3 py-1.5 font-mono-tech text-xs font-bold ${tone.chip}`}
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {cat.summary}
                    </p>
                  </div>

                  {/* Direct 1-click proof links */}
                  <div className="mt-5 border-t border-[var(--border-soft)] pt-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                        <Sparkles className="h-3 w-3 text-[var(--accent-orange)]" aria-hidden="true" />
                        <span>Proven in</span>
                      </span>

                      {matchedExperiences.map((exp) => (
                        <a
                          key={exp.id}
                          href="#experience"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] px-2.5 py-1 text-xs font-bold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)]"
                        >
                          <span>{exp.shortOrg}</span>
                        </a>
                      ))}

                      {matchedProjects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => onOpenProject(proj)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] px-2.5 py-1 text-xs font-bold text-[var(--accent-orange)] transition-colors hover:border-[var(--border-ink)] hover:underline"
                        >
                          <span>{proj.shortTitle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
});
