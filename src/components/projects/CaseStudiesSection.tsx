"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { projects, type CaseStudyItem } from "@/data/projects";
import {
  useIsDesktopViewport,
  usePrefersReducedMotion,
} from "@/lib/usePrefersReducedMotion";
import { CaseStudyVisual } from "./CaseStudyVisual";
import type {
  CircularCarouselHandle,
  CircularCarouselProps,
} from "./CircularCarousel";

interface CarouselCaseStudyItem {
  id: string;
  title: string;
  subtitle: string;
  project: CaseStudyItem;
}

const LazyCircularCarousel = dynamic(
  () =>
    import("./CircularCarousel").then((mod) => ({
      default: mod.CircularCarousel as React.ComponentType<
        CircularCarouselProps<CarouselCaseStudyItem>
      >,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="saas-card flex h-full w-full items-center justify-center rounded-2xl bg-[var(--bg-surface)] p-6 text-center">
        <p className="font-mono-tech text-xs font-semibold text-[var(--ink-muted)]">
          Loading project carousel…
        </p>
      </div>
    ),
  }
);

function CaseStudyCarouselCard({
  study,
  idx,
}: {
  study: CaseStudyItem;
  idx: number;
}) {
  return (
    <Link
      href={`/projects/${study.slug}`}
      className="saas-card saas-card-interactive group flex h-full w-full flex-col overflow-hidden rounded-[20px]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-soft)] bg-[var(--bg-beige)]/75 px-4 py-2.5">
        <div className="flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[var(--ink-secondary)]">
          <FolderOpen
            className="h-3.5 w-3.5 text-[var(--accent-green)]"
            aria-hidden="true"
          />
          <span>CASE 0{idx + 1}</span>
        </div>
        <span className="truncate font-mono-tech text-xs font-semibold text-[var(--accent-blue)]">
          {study.role}
        </span>
      </div>

      <div className="relative h-32 w-full shrink-0 overflow-hidden border-b border-[var(--border-soft)] bg-[var(--bg-beige)] sm:h-34">
        <CaseStudyVisual visualType={study.visualType} />
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="font-display line-clamp-2 text-lg leading-snug font-bold text-[var(--ink-primary)]">
            {study.title}
          </h3>
          <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {study.tagline}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {study.metrics.slice(0, 2).map((m) => (
              <div
                key={m.label}
                className="border-t border-[var(--border-soft)] pt-2"
              >
                <p className="truncate font-mono-tech text-sm font-bold text-[var(--ink-primary)]">
                  {m.value}
                </p>
                <p className="mt-0.5 truncate text-xs font-medium text-[var(--ink-muted)]">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-2.5">
          <span className="inline-flex min-h-[32px] items-center gap-1 text-sm font-semibold text-[var(--accent-green)] group-hover:underline">
            <span>Read case study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export const CaseStudiesSection = React.memo(function CaseStudiesSection() {
  const isDesktop = useIsDesktopViewport();
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<CircularCarouselHandle>(null);

  const count = projects.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const useCarousel = isDesktop && !prefersReduced;

  const carouselItems: CarouselCaseStudyItem[] = projects.map((project) => ({
    id: project.id,
    title: project.shortTitle,
    subtitle: project.role,
    project,
  }));

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="border-b border-[var(--border-soft)] py-16 sm:py-20"
    >
      <span id="projects" aria-hidden="true" className="scroll-mt-20" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
              Selected Work
            </p>
            <h2
              id="case-studies-heading"
              className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
            >
              Launches, retention work, and user data
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
              Open any card to read the full case study page.
            </p>
          </div>
          <p className="font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
            {projects.length} case studies
          </p>
        </div>

        {count > 0 && useCarousel && (
          <div className="mt-6">
            <div className="relative h-[535px] w-full sm:h-[600px]">
              <LazyCircularCarousel
                carouselRef={carouselRef}
                items={carouselItems}
                preset="orbit"
                intro="rise"
                cardWidth={364}
                aspectRatio={0.72}
                gap={28}
                curve={0}
                tilt={-6}
                perspective={2050}
                autoplay="off"
                momentum={0.62}
                snap
                draggable
                focusOnClick
                parallax={0.24}
                depthFade={0.28}
                fadeColor="var(--bg-paper)"
                cornerRadius={20}
                captions
                showArrows
                onChange={setActiveIndex}
                renderItem={(item, idx) => (
                  <CaseStudyCarouselCard study={item.project} idx={idx} />
                )}
              />
            </div>

            {count > 1 && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {projects.map((proj, idx) => {
                  const selected = idx === safeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => carouselRef.current?.focusIndex(idx)}
                      aria-label={`Focus ${proj.shortTitle}`}
                      aria-pressed={selected}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono-tech text-xs font-semibold transition-all duration-150 ${
                        selected
                          ? "border-[var(--cta-primary)] bg-[var(--cta-primary)] text-[var(--cta-primary-text)] shadow-sm"
                          : "border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full transition-colors ${
                          selected
                            ? "bg-[var(--accent-green)]"
                            : "bg-[var(--border-soft)]"
                        }`}
                      />
                      <span>{proj.shortTitle}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {count > 0 && !useCarousel && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects.map((study, idx) => (
              <CaseStudyCarouselCard key={study.id} study={study} idx={idx} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
});
