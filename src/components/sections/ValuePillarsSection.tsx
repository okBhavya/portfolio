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

function getAccentTones(accent: ValuePillar["accent"]) {
  switch (accent) {
    case "emerald":
      return {
        icon: "text-[var(--accent-green)]",
        strip: "bg-[var(--accent-green)]",
      };
    case "amber":
      return {
        icon: "text-[var(--accent-orange)]",
        strip: "bg-[var(--accent-orange)]",
      };
    case "slate":
    default:
      return {
        icon: "text-[var(--accent-blue)]",
        strip: "bg-[var(--accent-blue)]",
      };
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
              How I work
            </p>
            <h2
              id="pillars-heading"
              className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              What I actually do on a team
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Product management, go-to-market launches, and hands-on analytics so work doesn&apos;t stall after day one.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {profileConfig.valuePillars.map((pillar, idx) => {
            const Icon = getPillarIcon(pillar.id);
            const tones = getAccentTones(pillar.accent);

            return (
              <SectionReveal
                key={pillar.id}
                delay={idx * 0.04}
                className="flex"
              >
                <article className="saas-card relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-[var(--bg-paper)] p-6 pl-7">
                  {/* Left Color-Coded Accent Strip matching icon hex */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 left-0 w-1.5 ${tones.strip}`}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                        {pillar.eyebrow}
                      </span>
                      <Icon
                        className={`h-5 w-5 shrink-0 ${tones.icon}`}
                        aria-hidden="true"
                      />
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
