"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  GitMerge,
  RefreshCw,
} from "lucide-react";
import { profileConfig } from "@/data/profile";
import { SignatureSvg } from "@/components/SignatureSvg";
import { SectionReveal } from "@/components/SectionReveal";

const FOCUS_PILLARS = [
  {
    label: "Applied AI & Control",
    detail: "World models, continual RL & safety filters",
  },
  {
    label: "Clinical & Geo ML",
    detail: "Hospital NER & Sentinel-1 SAR segmentation",
  },
  {
    label: "Product & Analytics",
    detail: "SU App ₹12 Cr+ logs, DuckDB & CUPED A/B",
  },
  {
    label: "Full-Stack Systems",
    detail: "TypeScript MV3, FastAPI & automated tests",
  },
];

export function AboutSection() {
  const [selectedStepId, setSelectedStepId] = useState<string>(
    profileConfig.problemApproachFlow[0].id
  );

  const selectedStep =
    profileConfig.problemApproachFlow.find((s) => s.id === selectedStepId) ??
    profileConfig.problemApproachFlow[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b-2 border-[var(--border-soft)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div>
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-orange)] uppercase">
              01 · Field Notes &amp; Context
            </p>
            <h2
              id="about-heading"
              className="text-balance mt-1 font-serif-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
            >
              A bit about how I think &amp; build
            </h2>
          </div>
        </SectionReveal>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Full-height Education, Focus Areas & Courses Card (matches right card height on laptop) */}
          <SectionReveal delay={0.06} className="flex lg:col-span-5">
            <div className="ink-card flex h-full w-full flex-col justify-between rounded-3xl p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-3.5">
                  <Image
                    src="/images/bits-pilani-logo.png"
                    alt="BITS Pilani logo"
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_0_2px_rgba(255,253,249,0.75)]"
                  />
                  <div>
                    <p className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
                      {profileConfig.education.shortName}
                    </p>
                    <h3 className="mt-0.5 font-serif-display text-lg font-bold leading-snug text-[var(--ink-primary)] sm:text-xl">
                      {profileConfig.education.institution}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm font-semibold text-[var(--ink-secondary)]">
                  {profileConfig.education.degree}
                </p>
                <p className="mt-0.5 font-mono-tech text-xs text-[var(--ink-muted)]">
                  {profileConfig.education.period} ·{" "}
                  {profileConfig.education.location}
                </p>

                {/* Focus Pillars fill vertical rhythm naturally on laptop view */}
                <div className="mt-6">
                  <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                    Where I Spend My Time
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {FOCUS_PILLARS.map((pillar) => (
                      <div
                        key={pillar.label}
                        className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-3"
                      >
                        <p className="font-mono-tech text-[11px] font-bold text-[var(--accent-orange)]">
                          {pillar.label}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                          {pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                    Courses I&apos;ve Learnt
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {profileConfig.courses.map((course) => (
                      <span
                        key={course}
                        className="rounded-lg border border-[var(--border-ink)]/35 bg-[var(--bg-beige)]/75 px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t-2 border-[var(--border-soft)] pt-4">
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  Signed in Pilani
                </span>
                <SignatureSvg className="h-12 w-40 text-[var(--ink-primary)]" />
              </div>
            </div>
          </SectionReveal>

          {/* Right Column: Dedicated How I Approach a Problem Flowchart & Fixed-Height Breakdown */}
          <SectionReveal delay={0.12} className="flex lg:col-span-7">
            <div className="ink-card flex h-full w-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-green)] uppercase">
                    <GitMerge className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Engineering Workflow</span>
                  </span>
                  <span className="font-hand text-base font-semibold text-[var(--accent-blue)]">
                    Click any stage in the flow to inspect
                  </span>
                </div>

                <h3 className="text-balance mt-2 font-serif-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                  How I Approach a Problem
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {profileConfig.problemApproachIntro}
                </p>
              </div>

              {/* Interactive Engineering Decision Flowchart */}
              <div className="bg-notebook-grid mt-6 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <div
                  role="group"
                  aria-label="Problem-solving flowchart steps"
                  className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center lg:gap-1.5"
                >
                  {profileConfig.problemApproachFlow.map((node, index) => {
                    const isSelected = node.id === selectedStep.id;
                    const isLast =
                      index === profileConfig.problemApproachFlow.length - 1;
                    return (
                      <React.Fragment key={node.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedStepId(node.id)}
                          aria-pressed={isSelected}
                          className={`flex flex-1 flex-row items-center justify-between gap-2 rounded-xl border-2 px-3 py-2.5 text-left transition-all lg:flex-col lg:items-start lg:px-2.5 lg:py-3 ${
                            isSelected
                              ? "border-[var(--border-ink)] bg-[var(--accent-orange-fill)] text-[#FFFDF9] shadow-[0_3px_0_var(--border-ink)]"
                              : "border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:-translate-y-0.5 hover:border-[var(--border-ink)]"
                          }`}
                        >
                          <span
                            className={`font-mono-tech text-[10px] font-bold uppercase ${
                              isSelected
                                ? "text-[#FFFDF9]"
                                : "text-[var(--ink-muted)]"
                            }`}
                          >
                            Step {node.step}
                          </span>
                          <span className="text-xs font-bold leading-snug sm:text-[13px]">
                            {node.shortTitle}
                          </span>
                        </button>

                        {!isLast && (
                          <div
                            aria-hidden="true"
                            className="flex items-center justify-center text-[var(--ink-muted)]"
                          >
                            <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Feedback Loop Indicator */}
                <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-soft)] bg-[var(--bg-surface)]/85 px-3 py-2 font-mono-tech text-[11px] text-[var(--ink-secondary)]">
                  <RefreshCw
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-orange)]"
                    aria-hidden="true"
                  />
                  <span>
                    Feedback Loop: real user metrics &amp; error logs feed back
                    into{" "}
                    <span className="whitespace-nowrap font-bold text-[var(--ink-primary)]">
                      Step&nbsp;01
                    </span>
                  </span>
                </div>

                {/* Active Stage Deep-Dive */}
                <div className="mt-4 flex min-h-[245px] flex-col justify-between rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-surface)] p-4 sm:min-h-[215px] sm:p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-serif-display text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
                        {selectedStep.title}
                      </h4>
                      <span className="rounded-md bg-[var(--bg-beige)] px-2 py-0.5 font-mono-tech text-[11px] font-bold text-[var(--ink-secondary)]">
                        {selectedStep.step} / 05
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {selectedStep.summary}
                    </p>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-3">
                      <p className="font-mono-tech text-[10px] font-bold tracking-wider text-[var(--accent-blue)] uppercase">
                        Key Question I Ask
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                        {selectedStep.checkQuestion}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--accent-mustard-soft)]/55 p-3">
                      <p className="flex items-center gap-1 font-mono-tech text-[10px] font-bold tracking-wider text-[var(--accent-orange)] uppercase">
                        <Compass className="h-3 w-3" aria-hidden="true" />
                        <span>Where It Shows Up</span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                        {selectedStep.proofExample}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
