"use client";

import React from "react";
import { Compass, LineChart, Users } from "lucide-react";
import { profileConfig, type ValuePillar } from "@/data/profile";
import { SectionReveal } from "@/components/SectionReveal";

function getPillarIcon(id: string) {
  if (id === "discovery-relaunch") return Compass;
  if (id === "lifecycle-experimentation") return LineChart;
  return Users;
}

function getAccentBadge(accent: ValuePillar["accent"]) {
  switch (accent) {
    case "emerald":
      return "bg-[var(--accent-green-soft)] text-[var(--accent-green)]";
    case "amber":
      return "bg-[var(--accent-orange-soft)] text-[var(--accent-orange)]";
    case "slate":
    default:
      return "bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]";
  }
}

export const ValuePillarsSection = React.memo(function ValuePillarsSection() {
  return (
    <section
      id="pillars"
      aria-labelledby="pillars-heading"
      className="border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
              Operating Model
            </p>
            <h2
              id="pillars-heading"
              className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              How I Drive Go-To-Market
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Combining buyer discovery, quantitative cohort rigor, and direct technical implementation across launches and client rollouts.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {profileConfig.valuePillars.map((pillar, idx) => {
            const Icon = getPillarIcon(pillar.id);
            const badgeClass = getAccentBadge(pillar.accent);

            return (
              <SectionReveal
                key={pillar.id}
                delay={idx * 0.04}
                className="flex"
              >
                <article className="saas-card flex h-full w-full flex-col justify-between rounded-2xl bg-[var(--bg-paper)] p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                        {pillar.eyebrow}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${badgeClass}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-lg font-bold text-[var(--ink-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-soft)] pt-4">
                    {pillar.proofTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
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
