"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  FileSpreadsheet,
  FolderKanban,
  GitBranch,
  Users,
} from "lucide-react";
import { experiences, type ExperienceItem } from "@/data/experience";
import { projects, type CaseStudyItem } from "@/data/projects";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { SectionReveal } from "@/components/SectionReveal";

type ExperienceTabId = "internships" | "leadership" | "projects";

interface ExperienceSectionProps {
  onOpenProject?: (project: CaseStudyItem) => void;
}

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

export const ExperienceSection = React.memo(function ExperienceSection({
  onOpenProject,
}: ExperienceSectionProps) {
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
    {
      id: "projects",
      label: "Projects",
      count: projects.length,
      Icon: FolderKanban,
    },
  ];

  const activeItems = activeTab === "internships" ? internships : leadership;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
                Experience
              </p>
              <h2
                id="experience-heading"
                className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
              >
                What I&apos;ve done across teams
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Switch across internships, campus leadership roles, and shipped product &amp; GTM projects.
              </p>
            </div>

            {/* 3 Clickable Section Tabs */}
            <div
              role="tablist"
              aria-label="Experience categories"
              className="inline-flex w-full flex-wrap gap-2 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-1.5 sm:w-auto"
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
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:flex-initial sm:text-sm ${
                      isSelected
                        ? "bg-[var(--cta-primary)] text-[var(--cta-primary-text)] shadow-sm"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                    <span
                      className={`font-mono-tech text-[11px] ${
                        isSelected
                          ? "opacity-80"
                          : "text-[var(--ink-muted)]"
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
          {activeTab !== "projects" ? (
            <>
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-3.5 hidden w-px bg-[var(--border-soft)] sm:block"
              />

              <div className="space-y-6">
                {activeItems.map((exp, idx) => {
                  const tone = getAccentStyles(exp.accent);
                  const Icon = exp.section === "leadership" ? Users : Briefcase;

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
            </>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {projects.map((proj, idx) => (
                <SectionReveal key={proj.id} delay={idx * 0.04} className="flex">
                  <article className="saas-card flex h-full w-full flex-col justify-between rounded-2xl bg-[var(--bg-paper)] p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-blue)]/25 bg-[var(--accent-blue-soft)] px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[var(--accent-blue)]">
                          <FolderKanban className="h-3 w-3" aria-hidden="true" />
                          <span>{proj.role}</span>
                        </span>
                        <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {proj.timeline}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
                        {proj.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {proj.tagline}
                      </p>

                      {/* Key Metrics */}
                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        {proj.metrics.slice(0, 2).map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-3"
                          >
                            <p className="font-mono-tech text-sm font-bold text-[var(--ink-primary)]">
                              {m.value}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-4">
                      {onOpenProject ? (
                        <button
                          type="button"
                          onClick={() => onOpenProject(proj)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-green)] hover:underline"
                        >
                          <span>Open Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : (
                        <Link
                          href={`/projects/${proj.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-green)] hover:underline"
                        >
                          <span>Open Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}

                      <div className="flex items-center gap-2">
                        <Link
                          href={`/projects/${proj.slug}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
                        >
                          <FileSpreadsheet className="h-3 w-3" aria-hidden="true" />
                          <span>Full Brief</span>
                        </Link>
                        {proj.repoUrl && (
                          <a
                            href={proj.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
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
          )}
        </div>
      </div>
    </section>
  );
});
