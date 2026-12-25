"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/SocialIcons";
import {
  buildGmailComposeHref,
  profileConfig,
  type ProofMetric,
} from "@/data/profile";
import { HeroDeskScene } from "./HeroDeskScene";

function ProofMetricCard({
  metric,
  isClone = false,
}: {
  metric: ProofMetric;
  isClone?: boolean;
}) {
  const cardClasses =
    "saas-card saas-card-interactive group flex w-[calc((100cqi-12px)/2)] shrink-0 flex-col justify-between rounded-2xl p-4 sm:w-[calc((100cqi-32px)/3)] sm:p-5";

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

  if (metric.href.startsWith("/")) {
    return (
      <Link
        href={metric.href}
        tabIndex={isClone ? -1 : undefined}
        className={cardClasses}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      href={metric.href}
      tabIndex={isClone ? -1 : undefined}
      className={cardClasses}
    >
      {content}
    </a>
  );
}

export const HeroSection = React.memo(function HeroSection() {
  const linkedin = profileConfig.socials.find((s) => s.id === "linkedin");
  const instagram = profileConfig.socials.find((s) => s.id === "instagram");
  const github = profileConfig.socials.find((s) => s.id === "github");
  const gmailHref = buildGmailComposeHref();

  const heroLogos = [
    {
      id: "linkedin",
      label: "Bhavya Gupta on LinkedIn",
      title: `LinkedIn (${linkedin?.handle ?? "bhavya-gupta"})`,
      href: linkedin?.href ?? "#contact",
      Icon: LinkedInIcon,
    },
    {
      id: "instagram",
      label: "Bhavya Gupta on Instagram (@bhavya_g27)",
      title: `Instagram (${instagram?.handle ?? "@bhavya_g27"})`,
      href: instagram?.href ?? "https://www.instagram.com/bhavya_g27/",
      Icon: InstagramIcon,
    },
    {
      id: "github",
      label: "Bhavya Gupta on GitHub (@okBhavya)",
      title: `GitHub (${github?.handle ?? "@okBhavya"})`,
      href: github?.href ?? "https://github.com/okBhavya",
      Icon: GitHubIcon,
    },
    {
      id: "email",
      label: `Email Bhavya Gupta (${profileConfig.email})`,
      title: `Email (${profileConfig.email})`,
      href: gmailHref,
      Icon: Mail,
    },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-saas-grid border-b border-[var(--border-soft)] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            id="hero-heading"
            className="text-balance font-display text-3xl leading-[1.08] font-extrabold text-[var(--ink-primary)] sm:text-5xl lg:text-[3.1rem]"
          >
            {profileConfig.heroHeadline}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base lg:text-[17px]">
            {profileConfig.heroSubheadline}
          </p>
        </div>

        {/* Interactive Workdesk Illustration */}
        <div className="mx-auto mt-7 w-full max-w-[840px] sm:mt-8">
          <HeroDeskScene />
        </div>

        {/* Centered Natural Icon-Only Social Links Directly Under Workdesk */}
        <nav
          aria-label="Hero social links"
          className="mt-5 flex items-center justify-center gap-6"
        >
          {heroLogos.map(({ id, label, title, href, Icon }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={title}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full text-[var(--ink-primary)] transition-[transform,color] duration-150 hover:-translate-y-0.5 hover:text-[var(--accent-green)]"
            >
              <Icon className="h-7 w-7" aria-hidden="true" />
            </a>
          ))}
        </nav>

        {/* Single-Line Infinite Loop Metric Carousel (3 Visible Cards at a Time on >= 640px) */}
        <div
          role="region"
          aria-label="Key numbers across recent product, GTM, and data work"
          className="proof-marquee-viewport mt-10 w-full overflow-hidden py-1 sm:mt-11"
        >
          <div className="proof-marquee-track flex w-max">
            <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
              {profileConfig.heroProofMetrics.map((metric) => (
                <ProofMetricCard key={metric.id} metric={metric} />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
            >
              {profileConfig.heroProofMetrics.map((metric) => (
                <ProofMetricCard
                  key={`${metric.id}-clone`}
                  metric={metric}
                  isClone
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
