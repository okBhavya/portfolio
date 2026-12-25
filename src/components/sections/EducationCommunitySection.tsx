import React from "react";
import Image from "next/image";
import { profileConfig } from "@/data/profile";

export function EducationCommunitySection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border-soft)] bg-[var(--bg-paper)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
          Education &amp; Volunteering
        </p>
        <h2
          id="education-heading"
          className="font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
        >
          Background
        </h2>

        <div className="mt-6 grid gap-8 border-t border-[var(--border-soft)] pt-6 md:grid-cols-2 md:gap-10">
          <div className="flex items-start gap-4">
            <Image
              src="/images/bits-pilani-logo.png"
              alt="BITS Pilani logo"
              width={48}
              height={48}
              sizes="48px"
              loading="lazy"
              className="h-12 w-12 shrink-0 rounded-full object-contain"
            />
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {profileConfig.education.institution}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
                {profileConfig.education.degree} ·{" "}
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  {profileConfig.education.period}
                </span>
              </p>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                Coursework: {profileConfig.education.coursework}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Image
              src="/images/nss-logo.png"
              alt="National Service Scheme (NSS) emblem"
              width={48}
              height={48}
              sizes="48px"
              loading="lazy"
              className="h-12 w-12 shrink-0 rounded-full object-contain"
            />
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {profileConfig.community.organization}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
                {profileConfig.community.role} ·{" "}
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  {profileConfig.community.period}
                </span>
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {profileConfig.community.impact}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
