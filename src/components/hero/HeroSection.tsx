"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { HeroDeskScene } from "./HeroDeskScene";

export const HeroSection = React.memo(function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[var(--border-soft)] bg-[var(--bg-paper)] pt-6 pb-8 sm:pt-8 sm:pb-10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1
            id="hero-heading"
            className="text-balance font-display text-3xl leading-[1.08] font-extrabold text-[var(--ink-primary)] sm:text-5xl"
          >
            {profileConfig.heroHeadline}
          </h1>

          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
            {profileConfig.heroSubheadline}
          </p>

          <p className="mt-2.5 text-sm font-medium text-[var(--accent-green)]">
            {profileConfig.availabilityLine}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/projects/su-app-retention"
              data-analytics-case="su-app-retention"
              className="saas-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <span>See the SU App case study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={profileConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-resume="hero"
              className="saas-btn-secondary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <FileText
                className="h-4 w-4 text-[var(--accent-green)]"
                aria-hidden="true"
              />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="mt-5 sm:mt-6">
          <HeroDeskScene />
        </div>

        {/* Static 3-Item Proof Row (no marquee, no edge clipping) */}
        <dl
          data-testid="proof-row"
          className="mt-6 grid grid-cols-1 divide-y divide-[var(--border-soft)] border-t border-[var(--border-soft)] pt-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:pt-5"
        >
          {profileConfig.proofRow.map((item, idx) => (
            <div
              key={item.id}
              className={`py-3 sm:py-0 ${
                idx > 0 ? "sm:pl-6" : ""
              } ${idx < profileConfig.proofRow.length - 1 ? "sm:pr-6" : ""}`}
            >
              <dt className="font-mono-tech text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                {item.value}
              </dt>
              <dd className="mt-1 text-sm leading-snug text-[var(--ink-secondary)]">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
});
