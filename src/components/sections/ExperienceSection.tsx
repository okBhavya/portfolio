"use client";

import React, { useState } from "react";
import { Briefcase, Users } from "lucide-react";
import { experiences, type ExperienceItem } from "@/data/experience";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { SectionReveal } from "@/components/SectionReveal";

type ExperienceTabId = "internships" | "leadership";

function getAccentStyles(accent: ExperienceItem["accent"]) {
  switch (accent) {
    case "emerald":
      return {
        dot: "bg-[var(--accent-green)]",
        stat: "text-[var(--accent-green)]",
      };
    case "amber":
      return {
        dot: "bg-[var(--accent-orange)]",
        stat: "text-[var(--accent-orange)]",
      };
    case "slate":
    default:
      return {
        dot: "bg-[var(--accent-blue)]",
        stat: "text-[var(--accent-blue)]",
      };
  }
}

export const ExperienceSection = React.memo(function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<ExperienceTabId>("internships");

  const internships = experiences.filter((e) => e.section === "internships");
  const leadership = experiences.filter((e) => e.section === "leadership");

  const tabs: Array<{
    id: ExperienceTabId;
    label: string;
    count: number;
    Icon: typeof Briefcase;
  }> = [
    {
      id: "internships",
      label: "Internships",
      count: internships.length,
      Icon: Briefcase,
    },
    {
      id: "leadership",
      label: "Leadership",
      count: leadership.length,
      Icon: Users,
    },
  ];

  const activeItems = activeTab === "internships" ? internships : leadership;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="cv-deferred border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
              Experience
            </p>
            <h2
              id="experience-heading"
              className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
            >
              What I&apos;ve done
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Switch between internships and campus leadership roles.
            </p>

            {/* Always stacked directly below description text regardless of screen width */}
            <div
              role="tablist"
              aria-label="Experience categories"
              className="mt-5 inline-flex flex-wrap gap-2 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-1.5"
            >
              {tabs.map(({ id, label, count, Icon }) => {
                const isSelected = activeTab === id;
                return (
                  <button
                    key={id}
                    id={`exp-tab-${id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`exp-panel-${id}`}
                    onClick={() => setActiveTab(id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isSelected
                        ? "bg-[var(--cta-primary)] text-[var(--cta-primary-text)] shadow-sm"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                    <span
                      className={`font-mono-tech text-[11px] ${
                        isSelected ? "opacity-80" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        {/* Active Panel */}
        <div
          id={`exp-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`exp-tab-${activeTab}`}
          className="relative mt-10"
        >
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3.5 hidden w-px bg-[var(--border-soft)] sm:block"
          />

          <div className="space-y-6">
            {activeItems.map((exp, idx) => {
              const tone = getAccentStyles(exp.accent);

              return (
                <SectionReveal key={exp.id} delay={idx * 0.04}>
                  <article className="relative sm:pl-10">
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 left-[9px] hidden h-2.5 w-2.5 rounded-full ring-4 ring-[var(--bg-surface)] sm:block ${tone.dot}`}
                    />

                    <div className="saas-card rounded-2xl bg-[var(--bg-paper)] p-5 sm:p-7">
                      <div>
                        <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                          {exp.period} · {exp.location}
                        </span>
                        <h3 className="font-display mt-1.5 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-[var(--ink-secondary)]">
                          {exp.organization}
                        </p>
                      </div>

                      {/* Unboxed Inline Editorial KPI Stat Strip */}
                      {exp.metrics.length > 0 && (
                        <div className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-y border-[var(--border-soft)]/80 py-3.5">
                          {exp.metrics.map((metric, mIdx) => (
                            <div
                              key={metric.label}
                              className={
                                mIdx > 0
                                  ? "sm:border-l sm:border-[var(--border-soft)] sm:pl-8"
                                  : undefined
                              }
                            >
                              <div
                                className={`font-mono-tech text-xl font-extrabold tracking-tight sm:text-2xl ${tone.stat}`}
                              >
                                <AnimatedCounter
                                  value={metric.value}
                                  prefix={metric.prefix}
                                  suffix={metric.suffix}
                                  decimals={metric.decimals}
                                />
                              </div>
                              <div className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                        {exp.summary}
                      </p>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                        {exp.achievements.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-soft)] pt-4">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});
