"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
  TrendingUp,
} from "lucide-react";
import { capabilityColumns } from "@/data/skills";
import { suttProductPlaybook } from "@/data/experience";
import { projects, type CaseStudyItem } from "@/data/projects";
import { SectionReveal } from "@/components/SectionReveal";
import { useDeskTheme } from "@/components/ThemeProvider";

interface PlaybookSectionProps {
  onOpenProject: (project: CaseStudyItem) => void;
}

export const PlaybookSection = React.memo(function PlaybookSection({
  onOpenProject,
}: PlaybookSectionProps) {
  const { theme } = useDeskTheme();
  const isNight = theme === "night";
  const [selectedCohortId, setSelectedCohortId] = useState<string>(
    suttProductPlaybook[0].id
  );

  const selectedCohort =
    suttProductPlaybook.find((c) => c.id === selectedCohortId) ??
    suttProductPlaybook[0];

  return (
    <section
      id="playbook"
      aria-labelledby="playbook-heading"
      className="cv-deferred border-b border-[var(--border-soft)] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
              Capabilities &amp; Playbook
            </p>
            <h2
              id="playbook-heading"
              className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
            >
              How strategy pairs with shipping code
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              No skill percentage bars. Just the product, GTM, and data workflows I actually run on live teams.
            </p>
          </div>
        </SectionReveal>

        {/* 2-Column Textured Cotton-Paper Capabilities Sheets */}
        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          {capabilityColumns.map((col, idx) => {
            const matchedProjects = projects.filter((p) =>
              col.provenInProjects.includes(p.id)
            );
            const isEmerald = col.accent === "emerald";

            return (
              <SectionReveal key={col.id} delay={idx * 0.04} className="flex">
                <article className="saas-card relative flex h-full w-full flex-col overflow-hidden rounded-2xl">
                  <Image
                    src="/images/paper-texture.webp"
                    alt=""
                    aria-hidden="true"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 92vw, 560px"
                    className="pointer-events-none object-cover object-center"
                  />
                  {/* Contrast-preserving paper veil for Light & Dark modes */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${
                      isNight
                        ? "bg-[#121216]/92"
                        : "bg-[#FDFBF7]/72"
                    }`}
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
                    <div>
                      <p
                        className={`font-mono-tech text-[11px] font-bold tracking-wider uppercase ${
                          isEmerald
                            ? "text-[var(--accent-green)]"
                            : "text-[var(--accent-blue)]"
                        }`}
                      >
                        {col.eyebrow}
                      </p>
                      <h3 className="font-display mt-1.5 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                        {col.title}
                      </h3>
                      <p className="mt-1.5 border-b border-[var(--border-ink)]/65 pb-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {col.subtitle}
                      </p>

                      {/* Unboxed Handwritten/Typed Field-Note Entries directly on Paper */}
                      <ul className="mt-2 divide-y divide-[var(--border-soft)]/80">
                        {col.items.map((item) => (
                          <li key={item.name} className="py-3.5 first:pt-3 last:pb-1">
                            <div className="flex items-start gap-2.5">
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isEmerald
                                    ? "text-[var(--accent-green)]"
                                    : "text-[var(--accent-blue)]"
                                }`}
                                aria-hidden="true"
                              />
                              <div>
                                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                                  {item.name}
                                </p>
                                <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                                  {item.detail}
                                </p>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex min-h-[56px] flex-wrap content-start items-center gap-2 border-t border-[var(--border-ink)]/65 pt-4">
                      <span className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                        Proven in
                      </span>
                      {matchedProjects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => onOpenProject(proj)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-ink)]/60 bg-[var(--bg-surface)]/90 px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--accent-green)]"
                        >
                          <span>{proj.shortTitle}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>

        {/* Clean Unified Split Decision-Flow Card: Sample Playbook · SU App (₹12 Cr+) RFM Cohorts */}
        <SectionReveal delay={0.08}>
          <div className="saas-card mt-8 overflow-hidden rounded-2xl">
            {/* Header Bar */}
            <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-soft)] bg-[var(--bg-beige)]/45 px-6 py-4 sm:flex-row sm:items-center sm:px-7">
              <div className="flex items-center gap-2">
                <TrendingUp
                  className="h-4 w-4 shrink-0 text-[var(--accent-green)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                  Sample Playbook · SU App (₹12 Cr+) RFM Cohorts
                </h3>
              </div>
              <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                Select a student segment to inspect the retention decision flow
              </span>
            </div>

            {/* Clean Underline Tab Strip (No Slider, No Box Clutter) */}
            <div
              role="group"
              aria-label="SU App behavioral cohort selector"
              className="grid grid-cols-2 gap-1 border-b border-[var(--border-soft)] px-3 sm:grid-cols-4 sm:gap-0 sm:px-6"
            >
              {suttProductPlaybook.map((row, idx) => {
                const active = row.id === selectedCohort.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => setSelectedCohortId(row.id)}
                    aria-pressed={active}
                    className={`group relative border-b-2 px-2.5 py-3 text-left transition-colors sm:px-3 sm:py-3.5 ${
                      active
                        ? "border-[var(--accent-green)] text-[var(--ink-primary)]"
                        : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <span
                      className={`block font-mono-tech text-[10px] font-semibold tracking-wider uppercase ${
                        active
                          ? "text-[var(--accent-green)]"
                          : "text-[var(--ink-muted)]"
                      }`}
                    >
                      Segment 0{idx + 1}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold sm:text-[13px]">
                      {row.cohort}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Unified 3-Stage Hairline-Divided Decision Strip */}
            <div className="grid divide-y divide-[var(--border-soft)] md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                    01 · Cohort Signal
                  </span>
                  <span className="rounded-full border border-[var(--border-soft)] bg-[var(--bg-beige)] px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold text-[var(--ink-secondary)]">
                    {selectedCohort.share}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="my-2.5 h-0.5 w-8 rounded-full bg-[var(--ink-muted)]/40"
                />
                <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                  {selectedCohort.pattern}
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
                    02 · Lifecycle Lever
                  </span>
                  <ArrowRight
                    className="hidden h-3.5 w-3.5 text-[var(--accent-green)]/70 md:block"
                    aria-hidden="true"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="my-2.5 h-0.5 w-8 rounded-full bg-[var(--accent-green)]"
                />
                <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                  {selectedCohort.productAction}
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-blue)] uppercase">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>03 · Experiment Hypothesis</span>
                </span>
                <div
                  aria-hidden="true"
                  className="my-2.5 h-0.5 w-8 rounded-full bg-[var(--accent-blue)]"
                />
                <p className="text-sm leading-relaxed text-[var(--ink-primary)]">
                  {selectedCohort.experimentHypothesis}
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
});
