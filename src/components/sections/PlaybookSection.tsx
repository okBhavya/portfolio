"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  TrendingUp,
} from "lucide-react";
import { capabilityColumns } from "@/data/skills";
import { suttProductPlaybook } from "@/data/experience";
import { projects, type CaseStudyItem } from "@/data/projects";
import { SectionReveal } from "@/components/SectionReveal";

interface PlaybookSectionProps {
  onOpenProject: (project: CaseStudyItem) => void;
}

export const PlaybookSection = React.memo(function PlaybookSection({
  onOpenProject,
}: PlaybookSectionProps) {
  const [selectedCohortId, setSelectedCohortId] = useState<string>(
    suttProductPlaybook[0].id
  );

  const selectedIndex = Math.max(
    0,
    suttProductPlaybook.findIndex((c) => c.id === selectedCohortId)
  );
  const selectedCohort = suttProductPlaybook[selectedIndex] ?? suttProductPlaybook[0];

  const stepCohort = (delta: number) => {
    const nextIndex =
      (selectedIndex + delta + suttProductPlaybook.length) %
      suttProductPlaybook.length;
    setSelectedCohortId(suttProductPlaybook[nextIndex].id);
  };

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

        {/* 2-Column Capabilities Matrix */}
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          {capabilityColumns.map((col, idx) => {
            const matchedProjects = projects.filter((p) =>
              col.provenInProjects.includes(p.id)
            );
            const isEmerald = col.accent === "emerald";

            return (
              <SectionReveal key={col.id} delay={idx * 0.04} className="flex">
                <article className="saas-card flex h-full w-full flex-col rounded-2xl p-6 sm:p-7">
                  <div className="flex-1">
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
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {col.subtitle}
                    </p>

                    <ul className="mt-6 space-y-3.5">
                      {col.items.map((item) => (
                        <li
                          key={item.name}
                          className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-3.5"
                        >
                          <div className="flex items-center gap-2">
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${
                                isEmerald
                                  ? "text-[var(--accent-green)]"
                                  : "text-[var(--accent-blue)]"
                              }`}
                              aria-hidden="true"
                            />
                            <span className="text-sm font-semibold text-[var(--ink-primary)]">
                              {item.name}
                            </span>
                          </div>
                          <p className="mt-1 pl-6 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {item.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex min-h-[64px] flex-wrap content-start items-center gap-2 border-t border-[var(--border-soft)] pt-4">
                    <span className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                      Proven in
                    </span>
                    {matchedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onOpenProject(proj)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--accent-green)]"
                      >
                        <span>{proj.shortTitle}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>

        {/* Interactive Cohort & Retention Slider Playbook Strip */}
        <SectionReveal delay={0.08}>
          <div className="saas-card mt-6 rounded-2xl p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <TrendingUp
                  className="h-4 w-4 text-[var(--accent-green)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                  Sample Playbook · SU App (₹12 Cr+) RFM Cohorts
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono-tech text-xs font-semibold text-[var(--ink-muted)]">
                  Cohort {selectedIndex + 1} / {suttProductPlaybook.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepCohort(-1)}
                  aria-label="Previous cohort"
                  className="saas-btn-secondary inline-flex h-8 w-8 items-center justify-center rounded-lg"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepCohort(1)}
                  aria-label="Next cohort"
                  className="saas-btn-secondary inline-flex h-8 w-8 items-center justify-center rounded-lg"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Cohort Slider Control */}
            <div
              role="group"
              aria-label="SU App behavioral cohort selector"
              className="mt-5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-3.5 sm:p-4"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-[11px] font-semibold text-[var(--ink-muted)]">
                  01
                </span>
                <input
                  type="range"
                  min={0}
                  max={suttProductPlaybook.length - 1}
                  step={1}
                  value={selectedIndex}
                  onChange={(e) => {
                    const row = suttProductPlaybook[Number(e.target.value)];
                    if (row) setSelectedCohortId(row.id);
                  }}
                  aria-label="Slide through SU App behavioral cohorts"
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-muted)] accent-[var(--accent-green)]"
                />
                <span className="font-mono-tech text-[11px] font-semibold text-[var(--ink-muted)]">
                  0{suttProductPlaybook.length}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {suttProductPlaybook.map((row, idx) => {
                  const active = row.id === selectedCohort.id;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => setSelectedCohortId(row.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-between gap-1.5 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-all ${
                        active
                          ? "border-[var(--cta-primary)] bg-[var(--cta-primary)] text-[var(--cta-primary-text)] shadow-sm"
                          : "border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <span className="truncate">{row.cohort}</span>
                      <span
                        className={`shrink-0 font-mono-tech text-[10px] ${
                          active ? "opacity-75" : "text-[var(--ink-muted)]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4">
                <p className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                  Cohort Signal · {selectedCohort.share}
                </p>
                <div
                  aria-hidden="true"
                  className="my-2 h-0.5 w-9 rounded-full bg-[var(--ink-muted)]/45"
                />
                <p className="text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                  {selectedCohort.pattern}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4">
                <p className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
                  Lifecycle Lever
                </p>
                <div
                  aria-hidden="true"
                  className="my-2 h-0.5 w-9 rounded-full bg-[var(--accent-green)]"
                />
                <p className="text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                  {selectedCohort.productAction}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4">
                <p className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--accent-blue)] uppercase">
                  <FlaskConical className="h-3 w-3" aria-hidden="true" />
                  <span>Experiment Hypothesis</span>
                </p>
                <div
                  aria-hidden="true"
                  className="my-2 h-0.5 w-9 rounded-full bg-[var(--accent-blue)]"
                />
                <p className="text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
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
