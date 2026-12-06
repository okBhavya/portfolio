"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, FileSpreadsheet, FolderOpen, GitBranch } from "lucide-react";
import { projects, type CaseStudyItem } from "@/data/projects";
import {
  useIsDesktopViewport,
  usePrefersReducedMotion,
} from "@/lib/usePrefersReducedMotion";
import { SectionReveal } from "@/components/SectionReveal";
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

interface CaseStudiesSectionProps {
  onOpenProject: (project: CaseStudyItem) => void;
}

function CaseStudyCarouselCard({
  study,
  idx,
  isActive,
  alwaysDirectOpen = false,
  onOpenProject,
}: {
  study: CaseStudyItem;
  idx: number;
  isActive: boolean;
  alwaysDirectOpen?: boolean;
  onOpenProject: (project: CaseStudyItem) => void;
}) {
  const canOpenBanner = isActive || alwaysDirectOpen;

  return (
    <article className="saas-card flex h-full w-full flex-col overflow-hidden rounded-[20px]">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-soft)] bg-[var(--bg-beige)]/75 px-4 py-2.5">
        <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-bold text-[var(--ink-secondary)]">
          <FolderOpen
            className="h-3.5 w-3.5 text-[var(--accent-green)]"
            aria-hidden="true"
          />
          <span>CASE 0{idx + 1}</span>
        </div>
        <span className="truncate font-mono-tech text-[10.5px] font-semibold text-[var(--accent-blue)]">
          {study.role}
        </span>
      </div>

      {/* Visual Header Banner */}
      <div className="group relative h-32 w-full shrink-0 overflow-hidden border-b border-[var(--border-soft)] bg-[var(--bg-beige)] sm:h-34">
        <CaseStudyVisual visualType={study.visualType} />
        {canOpenBanner && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenProject(study);
            }}
            aria-label={`Open case study for ${study.title}`}
            className="absolute inset-0 z-10 cursor-pointer bg-transparent focus-visible:outline-offset-[-4px]"
          />
        )}
      </div>

      {/* Body */}
      <div className="flex min-h-0 flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="font-display line-clamp-2 text-[17px] leading-snug font-bold text-[var(--ink-primary)]">
            {study.title}
          </h3>
          <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-relaxed text-[var(--ink-secondary)]">
            {study.tagline}
          </p>

          {/* Top 2 Outcomes */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            {study.metrics.slice(0, 2).map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] px-2.5 py-2"
              >
                <p className="truncate font-mono-tech text-xs font-bold text-[var(--ink-primary)] sm:text-[13px]">
                  {m.value}
                </p>
                <p className="mt-0.5 truncate text-[10.5px] font-medium text-[var(--ink-muted)]">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3">
          <div className="flex flex-nowrap items-center gap-1 overflow-hidden">
            {study.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="shrink-0 whitespace-nowrap rounded-md border border-[var(--border-soft)] bg-[var(--bg-beige)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Card Footer Actions */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-2.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenProject(study);
              }}
              className="inline-flex min-h-[32px] items-center gap-1 text-xs font-semibold text-[var(--accent-green)] hover:underline"
            >
              <span>Open Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1.5">
              <Link
                href={`/projects/${study.slug}`}
                onClick={(e) => e.stopPropagation()}
                aria-label={`Read standalone case study page for ${study.shortTitle}`}
                className="inline-flex min-h-[28px] items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] px-2 py-1 font-mono-tech text-[10.5px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
              >
                <FileSpreadsheet className="h-3 w-3" aria-hidden="true" />
                <span>Full Brief</span>
              </Link>

              {study.repoUrl && (
                <a
                  href={study.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${study.shortTitle} GitHub Repository`}
                  className="inline-flex min-h-[28px] items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] px-2 py-1 font-mono-tech text-[10.5px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
                >
                  <GitBranch className="h-3 w-3" aria-hidden="true" />
                  <span>Repo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export const CaseStudiesSection = React.memo(function CaseStudiesSection({
  onOpenProject,
}: CaseStudiesSectionProps) {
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
      className="border-b border-[var(--border-soft)] py-16 sm:py-22"
    >
      {/* Preserved anchor for legacy /#projects links */}
      <span id="projects" aria-hidden="true" className="scroll-mt-20" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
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
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {useCarousel
                  ? "Drag, use Left/Right keys, or click any card to inspect the full case study breakdown."
                  : "Each write-up covers what broke, what I found by talking to users or querying logs, what shipped, and what moved."}
              </p>
            </div>
            <p className="font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
              {projects.length} case studies · interactive showcase
            </p>
          </div>
        </SectionReveal>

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
                onItemClick={(item) => onOpenProject(item.project)}
                renderItem={(item, idx, isActive) => (
                  <CaseStudyCarouselCard
                    study={item.project}
                    idx={idx}
                    isActive={isActive}
                    onOpenProject={onOpenProject}
                  />
                )}
              />
            </div>

            {/* Orbital Project Selector Strip */}
            {count > 1 && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                {projects.map((proj, idx) => {
                  const selected = idx === safeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => carouselRef.current?.focusIndex(idx)}
                      aria-label={`Focus ${proj.shortTitle}`}
                      aria-pressed={selected}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold transition-all duration-150 ${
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

        {/* Accessible stacked cards on mobile (< 768px) or reduced-motion */}
        {count > 0 && !useCarousel && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects.map((study, idx) => (
              <CaseStudyCarouselCard
                key={study.id}
                study={study}
                idx={idx}
                isActive
                alwaysDirectOpen
                onOpenProject={onOpenProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
});
