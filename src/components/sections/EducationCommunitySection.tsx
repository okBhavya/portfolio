"use client";

import React from "react";
import { GraduationCap, HeartHandshake } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { SectionReveal } from "@/components/SectionReveal";

export const EducationCommunitySection = React.memo(
  function EducationCommunitySection() {
    return (
      <section
        id="education"
        aria-labelledby="education-heading"
        className="border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                  Education &amp; Community
                </p>
                <h2
                  id="education-heading"
                  className="font-display mt-1 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl"
                >
                  Academic Foundation &amp; Volunteering
                </h2>
              </div>
            </div>
          </SectionReveal>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {/* Education Card */}
            <SectionReveal delay={0.03} className="flex">
              <article className="saas-card flex w-full flex-col justify-between rounded-2xl bg-[var(--bg-paper)] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--accent-green)] uppercase">
                      Education
                    </span>
                    <h3 className="font-display mt-1 text-lg font-bold text-[var(--ink-primary)]">
                      {profileConfig.education.institution}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
                      {profileConfig.education.degree}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--accent-green)]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-3.5 text-xs text-[var(--ink-muted)]">
                  <span className="font-mono-tech">
                    {profileConfig.education.period} ·{" "}
                    {profileConfig.education.location}
                  </span>
                  <span className="font-medium text-[var(--ink-primary)]">
                    {profileConfig.education.coursework}
                  </span>
                </div>
              </article>
            </SectionReveal>

            {/* NSS Community Card */}
            <SectionReveal delay={0.06} className="flex">
              <article className="saas-card flex w-full flex-col justify-between rounded-2xl bg-[var(--bg-paper)] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--accent-blue)] uppercase">
                      Community
                    </span>
                    <h3 className="font-display mt-1 text-lg font-bold text-[var(--ink-primary)]">
                      {profileConfig.community.organization}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
                      {profileConfig.community.role}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--accent-blue)]">
                    <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-[var(--border-soft)] pt-3.5 text-xs">
                  <p className="text-[var(--ink-primary)] leading-relaxed">
                    {profileConfig.community.impact}
                  </p>
                  <p className="font-mono-tech text-[var(--ink-muted)]">
                    {profileConfig.community.period}
                  </p>
                </div>
              </article>
            </SectionReveal>
          </div>
        </div>
      </section>
    );
  }
);
