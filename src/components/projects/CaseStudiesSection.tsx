import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

export function CaseStudiesSection() {
  const [lead, ...rest] = projects;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-14 sm:py-20"
    >
      {/* Keep legacy anchors working */}
      <span id="case-studies" aria-hidden="true" className="scroll-mt-20" />
      <span id="projects" aria-hidden="true" className="scroll-mt-20" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
            Selected Work
          </p>
          <h2
            id="work-heading"
            className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
          >
            Case studies
          </h2>
        </div>

        {/* Lead Case Study: SU App */}
        {lead && (
          <Link
            href={`/projects/${lead.slug}`}
            data-analytics-case={lead.slug}
            className="saas-card saas-card-interactive group mt-8 block rounded-2xl bg-[var(--bg-paper)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech text-xs font-semibold text-[var(--accent-green)] uppercase">
                Lead case study
              </span>
              <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                {lead.role}
              </span>
            </div>

            <h3 className="font-display mt-3 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
              {lead.title}
            </h3>

            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="font-mono-tech text-xs font-semibold text-[var(--ink-muted)] uppercase">
                  Problem
                </dt>
                <dd className="mt-1 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {lead.cardProblem}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-xs font-semibold text-[var(--ink-muted)] uppercase">
                  Result
                </dt>
                <dd className="mt-1 text-base leading-relaxed text-[var(--ink-primary)]">
                  {lead.cardResult}
                </dd>
              </div>
            </dl>

            <span className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-green)] group-hover:underline">
              <span>Read the SU App case study</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        )}

        {/* Supporting Case Studies: 3 clean equal cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {rest.map((study) => (
            <Link
              key={study.id}
              href={`/projects/${study.slug}`}
              data-analytics-case={study.slug}
              className="saas-card saas-card-interactive group flex h-full flex-col justify-between rounded-2xl bg-[var(--bg-paper)] p-5 sm:p-6"
            >
              <div>
                <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  {study.role}
                </p>

                <h3 className="font-display mt-2 text-xl font-bold leading-snug text-[var(--ink-primary)]">
                  {study.title}
                </h3>

                {study.label && (
                  <p className="mt-2 text-sm font-medium text-[var(--accent-blue)]">
                    {study.label}
                  </p>
                )}

                {study.cardImage && (
                  <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border-soft)] bg-[#ffffff]">
                    <Image
                      src={study.cardImage.src}
                      alt={study.cardImage.alt}
                      width={study.cardImage.width}
                      height={study.cardImage.height}
                      loading="lazy"
                      sizes="(max-width: 768px) 92vw, 300px"
                      className="h-36 w-full object-contain p-1"
                    />
                  </div>
                )}

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {study.cardProblem}
                </p>
                <p className="mt-2 text-sm leading-relaxed font-medium text-[var(--ink-primary)]">
                  {study.cardResult}
                </p>
              </div>

              <span className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-green)] group-hover:underline">
                <span>Read case study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
