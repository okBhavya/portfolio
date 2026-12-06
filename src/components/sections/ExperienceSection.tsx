"use client";

import React from "react";
import { Briefcase, Users } from "lucide-react";
import { experiences, type ExperienceItem } from "@/data/experience";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { SectionReveal } from "@/components/SectionReveal";

function getAccentStyles(accent: ExperienceItem["accent"]) {
  switch (accent) {
    case "emerald":
      return {
        dot: "bg-[var(--accent-green)]",
        pill: "border-[var(--accent-green)]/25 bg-[var(--accent-green-soft)] text-[var(--accent-green)]",
      };
    case "amber":
      return {
        dot: "bg-[var(--accent-orange)]",
        pill: "border-[var(--accent-orange)]/25 bg-[var(--accent-orange-soft)] text-[var(--accent-orange)]",
      };
    case "slate":
    default:
      return {
        dot: "bg-[var(--accent-blue)]",
        pill: "border-[var(--accent-blue)]/25 bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]",
      };
  }
}

export const ExperienceSection = React.memo(function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
              Experience &amp; Leadership
            </p>
            <h2
              id="experience-heading"
              className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
            >
              Commercial Scope, Ownership &amp; Rollouts
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Experience spanning customer-facing product deployment, lifecycle ownership, alumni partnerships, and statewide tool rollouts.
            </p>
          </div>
        </SectionReveal>

        {/* Clean Vertical Timeline */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3.5 hidden w-px bg-[var(--border-soft)] sm:block"
          />

          <div className="space-y-6">
            {experiences.map((exp, idx) => {
              const tone = getAccentStyles(exp.accent);
              const Icon = exp.id === "legacy" ? Users : Briefcase;

              return (
                <SectionReveal key={exp.id} delay={idx * 0.04}>
                  <article className="relative sm:pl-10">
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 left-[9px] hidden h-2.5 w-2.5 rounded-full ring-4 ring-[var(--bg-surface)] sm:block ${tone.dot}`}
                    />

                    <div className="saas-card rounded-2xl bg-[var(--bg-paper)] p-5 sm:p-7">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold ${tone.pill}`}
                            >
                              <Icon className="h-3 w-3" aria-hidden="true" />
                              <span>{exp.impactTag}</span>
                            </span>
                            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                              {exp.period} · {exp.location}
                            </span>
                          </div>

                          <h3 className="font-display mt-2.5 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                            {exp.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-semibold text-[var(--ink-secondary)]">
                            {exp.organization}
                          </p>
                        </div>

                        {/* Metric Tiles */}
                        {exp.metrics.length > 0 && (
                          <div className="flex flex-wrap gap-2.5 sm:justify-end">
                            {exp.metrics.map((metric) => (
                              <div
                                key={metric.label}
                                className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-3.5 py-2 text-left sm:text-right"
                              >
                                <div className="font-mono-tech text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                                  <AnimatedCounter
                                    value={metric.value}
                                    prefix={metric.prefix}
                                    suffix={metric.suffix}
                                    decimals={metric.decimals}
                                  />
                                </div>
                                <div className="text-[11px] font-medium text-[var(--ink-muted)]">
                                  {metric.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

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
