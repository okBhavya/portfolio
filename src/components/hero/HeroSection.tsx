"use client";

import React from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/SocialIcons";
import { profileConfig } from "@/data/profile";

export const HeroSection = React.memo(function HeroSection() {
  const linkedinUrl =
    profileConfig.socials.find((s) => s.id === "linkedin")?.href ?? "#contact";

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-saas-grid border-b border-[var(--border-soft)] pt-12 pb-14 sm:pt-18 sm:pb-18 lg:pt-20 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Status / Availability Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] shadow-[var(--shadow-card)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-green)]"
            />
            <span className="font-mono-tech text-[11.5px] font-medium tracking-tight">
              {profileConfig.statusPill}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="text-balance font-display mt-6 text-4xl leading-[1.06] font-extrabold text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem]"
          >
            {profileConfig.heroHeadline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {profileConfig.heroSubheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#case-studies"
              className="saas-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <span>Explore GTM Case Studies</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="saas-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <Mail
                className="h-4 w-4 text-[var(--accent-green)]"
                aria-hidden="true"
              />
              <span>Contact Me</span>
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bhavya Gupta on LinkedIn"
              className="saas-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <LinkedInIcon className="h-4 w-4 text-[var(--ink-primary)]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* 5-Metric Proof Strip Immediately Below Hero */}
        <div
          role="region"
          aria-label="Verified commercial and operational metrics"
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {profileConfig.heroProofMetrics.map((metric, idx) => {
            const isLast = idx === profileConfig.heroProofMetrics.length - 1;
            const cardClasses = `saas-card saas-card-interactive group flex flex-col justify-between rounded-2xl p-4 sm:p-5 ${
              isLast ? "col-span-2 sm:col-span-1" : ""
            }`;
            const content = (
              <>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono-tech text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                    {metric.value}
                  </span>
                  <ArrowUpRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-green)]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3">
                  <p className="text-xs font-semibold leading-snug text-[var(--ink-primary)]">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[var(--ink-muted)]">
                    {metric.detail}
                  </p>
                </div>
              </>
            );

            return metric.href.startsWith("/") ? (
              <Link key={metric.id} href={metric.href} className={cardClasses}>
                {content}
              </Link>
            ) : (
              <a key={metric.id} href={metric.href} className={cardClasses}>
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
});
