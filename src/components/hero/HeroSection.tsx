"use client";

import React from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/SocialIcons";
import { buildGmailComposeHref, profileConfig } from "@/data/profile";
import { HeroDeskScene } from "./HeroDeskScene";

const HERO_PROOF_STRIP = [
  {
    value: "₹12 Cr+",
    label: "Campus txns analysed",
    href: "#experience",
    isRoute: false,
    accent: "text-[var(--accent-orange)]",
  },
  {
    value: "16,000+",
    label: "Schools covered (KITE)",
    href: "#experience",
    isRoute: false,
    accent: "text-[var(--accent-green)]",
  },
  {
    value: "80% vs 20%",
    label: "MPC vs PID baseline",
    href: "/projects/world-models",
    isRoute: true,
    accent: "text-[var(--accent-blue)]",
  },
  {
    value: "42.4M",
    label: "Events processed",
    href: "/projects/customer-intelligence",
    isRoute: true,
    accent: "text-[var(--accent-orange)]",
  },
] as const;

export const HeroSection = React.memo(function HeroSection() {
  const statusLabel =
    profileConfig.availability.labels[profileConfig.availability.mode];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b-2 border-[var(--border-soft)] pt-4 pb-16 sm:pt-6 sm:pb-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Centerpiece: Floating Hand-Drawn Interactive Workdesk */}
        <HeroDeskScene />

        {/* Centered High-Contrast Social Row directly under Desk (>= 44x44 tap targets) */}
        <div
          aria-label="Quick social links"
          className="mt-4 flex items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href={
              profileConfig.socials.find((s) => s.id === "linkedin")?.href ?? "#"
            }
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-beige)] hover:text-[var(--ink-primary)]"
          >
            <LinkedInIcon className="h-6 w-6" />
          </a>
          <a
            href={
              profileConfig.socials.find((s) => s.id === "instagram")?.href ??
              "#"
            }
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-beige)] hover:text-[var(--ink-primary)]"
          >
            <InstagramIcon className="h-6 w-6" />
          </a>
          <a
            href={
              profileConfig.socials.find((s) => s.id === "github")?.href ?? "#"
            }
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-beige)] hover:text-[var(--ink-primary)]"
          >
            <GitHubIcon className="h-6 w-6" />
          </a>
          <a
            href={buildGmailComposeHref()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-beige)] hover:text-[var(--ink-primary)]"
          >
            <Mail className="h-6 w-6" aria-hidden="true" />
          </a>
        </div>

        {/* Clean Centered Editorial Bio Copy */}
        <div className="mx-auto mt-6 max-w-2xl text-center">
          <p className="font-hand text-2xl font-bold text-[var(--accent-orange)] sm:text-3xl">
            {profileConfig.heroGreeting}
          </p>

          <h1
            id="hero-heading"
            className="text-balance mt-1.5 font-serif-display text-2xl leading-[1.2] font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
          >
            {profileConfig.heroHeadline}
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {profileConfig.heroSupporting}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="ink-button inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-orange-fill)] px-5 py-2.5 text-sm font-bold text-[#FFFDF9]"
            >
              <span>Explore my work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Bhavya Gupta Resume PDF"
              className="ink-button inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-green-fill)] px-5 py-2.5 text-sm font-bold text-[#FFFDF9]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="ink-button inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-bold text-[var(--ink-primary)]"
            >
              <Mail
                className="h-4 w-4 text-[var(--accent-green)]"
                aria-hidden="true"
              />
              <span>Let&apos;s connect</span>
            </a>
          </div>

          {/* Compact Scannable Proof Strip */}
          <div
            role="region"
            aria-label="Selected impact highlights"
            className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
          >
            {HERO_PROOF_STRIP.map((stat) => {
              const cardClass =
                "ink-card-interactive group flex flex-col justify-between rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-left shadow-[0_3px_0_var(--border-ink)]";
              const inner = (
                <>
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`font-mono-tech text-sm font-extrabold sm:text-base ${stat.accent}`}
                    >
                      {stat.value}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-1 text-[11px] font-medium leading-tight text-[var(--ink-secondary)]">
                    {stat.label}
                  </span>
                </>
              );
              return stat.isRoute ? (
                <Link key={stat.label} href={stat.href} className={cardClass}>
                  {inner}
                </Link>
              ) : (
                <a key={stat.label} href={stat.href} className={cardClass}>
                  {inner}
                </a>
              );
            })}
          </div>

          <p
            title={profileConfig.availability.detail}
            className="mt-5 inline-flex items-center gap-2 font-mono-tech text-xs font-medium text-[var(--ink-muted)]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-[var(--accent-green)]"
            />
            <span>{statusLabel}</span>
          </p>
        </div>
      </div>
    </section>
  );
});
