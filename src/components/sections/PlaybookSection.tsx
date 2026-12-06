"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, FlaskConical, TrendingUp } from "lucide-react";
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
              Capabilities &amp; Operator Playbook
            </p>
            <h2
              id="playbook-heading"
              className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
            >
              GTM Rigor Meets Technical Autonomy
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              No skill percentage bars — just the GTM motions and technical tooling used directly in live environments.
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

        {/* Interactive Cohort & Retention Playbook Strip */}
        <SectionReveal delay={0.08}>
          <div className="saas-card mt-6 rounded-2xl p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <TrendingUp
                  className="h-4 w-4 text-[var(--accent-green)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                  Interactive Sample · SU App (₹12 Cr+) RFM &amp; Experiment Playbook
                </h3>
              </div>
              <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                Select a student segment to inspect lifecycle action
              </span>
            </div>

            <div
              role="group"
              aria-label="SU App behavioral cohort selector"
              className="mt-4 flex flex-wrap gap-2"
            >
              {suttProductPlaybook.map((row) => {
                const active = row.id === selectedCohort.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => setSelectedCohortId(row.id)}
                    aria-pressed={active}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[var(--cta-primary)] bg-[var(--cta-primary)] text-[var(--cta-primary-text)]"
                        : "border-[var(--border-soft)] bg-[var(--bg-paper)] text-[var(--ink-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {row.cohort}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4">
                <p className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                  Cohort Signal · {selectedCohort.share}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                  {selectedCohort.pattern}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4">
                <p className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
                  Lifecycle Lever
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                  {selectedCohort.productAction}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4">
                <p className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--accent-blue)] uppercase">
                  <FlaskConical className="h-3 w-3" aria-hidden="true" />
                  <span>Experiment Hypothesis</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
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
