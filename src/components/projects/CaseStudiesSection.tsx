"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, FileSpreadsheet, GitBranch } from "lucide-react";
import { projects, type CaseStudyItem } from "@/data/projects";
import { SectionReveal } from "@/components/SectionReveal";
import { CaseStudyVisual } from "./CaseStudyVisual";

interface CaseStudiesSectionProps {
  onOpenProject: (project: CaseStudyItem) => void;
}

export const CaseStudiesSection = React.memo(function CaseStudiesSection({
  onOpenProject,
}: CaseStudiesSectionProps) {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="border-b border-[var(--border-soft)] py-16 sm:py-22"
    >
      {/* Preserved anchor for legacy /#projects links */}
      <span id="projects" aria-hidden="true" className="scroll-mt-20" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
                Featured GTM Case Studies
              </p>
              <h2
                id="case-studies-heading"
                className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
              >
                Product Launches, Retention Loops &amp; Growth Proof
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Every case follows problem framing, customer or data discovery, GTM execution, and measurable commercial outcomes.
              </p>
            </div>
            <p className="font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
              {projects.length} Deep Dives · Open any card for full breakdown
            </p>
          </div>
        </SectionReveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          {projects.map((study, idx) => (
            <SectionReveal
              key={study.id}
              delay={idx * 0.04}
              className="flex"
            >
              <article className="saas-card saas-card-interactive flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl">
                <div>
                  {/* Card Visual Banner */}
                  <div className="relative h-40 w-full overflow-hidden border-b border-[var(--border-soft)] bg-[var(--bg-beige)]">
                    <CaseStudyVisual visualType={study.visualType} />
                    <button
                      type="button"
                      onClick={() => onOpenProject(study)}
                      aria-label={`Open case study for ${study.title}`}
                      className="absolute inset-0 z-10 cursor-pointer bg-transparent"
                    />
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {study.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-beige)] px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="font-mono-tech text-[11px] font-semibold text-[var(--ink-muted)]">
                        CASE 0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold text-[var(--ink-primary)] sm:text-[22px]">
                      {study.title}
                    </h3>

                    {/* Structured 4-stage micro-scan grid */}
                    <dl className="mt-4 space-y-2.5 text-sm">
                      <div>
                        <dt className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                          Context / Problem
                        </dt>
                        <dd className="mt-0.5 leading-relaxed text-[var(--ink-secondary)]">
                          {study.contextProblem}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--accent-blue)] uppercase">
                          Insight &amp; Discovery
                        </dt>
                        <dd className="mt-0.5 leading-relaxed text-[var(--ink-secondary)]">
                          {study.insightDiscovery}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono-tech text-[10.5px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
                          GTM Strategy &amp; Execution
                        </dt>
                        <dd className="mt-0.5 leading-relaxed text-[var(--ink-secondary)]">
                          {study.gtmExecution}
                        </dd>
                      </div>
                    </dl>

                    {/* Top 2 Outcomes Strip */}
                    <div className="mt-5 grid grid-cols-2 gap-2.5">
                      {study.metrics.slice(0, 2).map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-3"
                        >
                          <p className="font-mono-tech text-sm font-bold text-[var(--ink-primary)] sm:text-[15px]">
                            {m.value}
                          </p>
                          <p className="mt-0.5 text-[11.5px] font-medium text-[var(--ink-muted)]">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-soft)] bg-[var(--bg-paper)] px-5 py-3.5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => onOpenProject(study)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-green)] transition-colors hover:underline"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/projects/${study.slug}`}
                      aria-label={`Read standalone case study page for ${study.shortTitle}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
                    >
                      <FileSpreadsheet className="h-3 w-3" aria-hidden="true" />
                      <span>Full Brief</span>
                    </Link>

                    {study.repoUrl && (
                      <a
                        href={study.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${study.shortTitle} GitHub Repository`}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
                      >
                        <GitBranch className="h-3 w-3" aria-hidden="true" />
                        <span>Repo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
});
