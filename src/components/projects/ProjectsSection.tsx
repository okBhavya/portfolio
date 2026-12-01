"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FolderOpen, GitBranch } from "lucide-react";
import {
  projects,
  type ProjectItem,
} from "@/data/projects";
import {
  useIsDesktopViewport,
  usePrefersReducedMotion,
} from "@/lib/usePrefersReducedMotion";
import { SectionReveal } from "@/components/SectionReveal";
import { useDeskTheme } from "@/components/ThemeProvider";
import { LazyProjectVideo } from "./LazyProjectVideo";
import { ProjectSketchVisual } from "./ProjectSketchVisual";
import type {
  CircularCarouselHandle,
  CircularCarouselProps,
} from "./CircularCarousel";

interface CarouselProjectItem {
  id: string;
  title: string;
  subtitle: string;
  project: ProjectItem;
}

const LazyCircularCarousel = dynamic(
  () =>
    import("./CircularCarousel").then((mod) => ({
      default: mod.CircularCarousel as React.ComponentType<
        CircularCarouselProps<CarouselProjectItem>
      >,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="ink-card flex h-full w-full items-center justify-center rounded-3xl bg-[var(--bg-surface)] p-6 text-center">
        <p className="font-mono-tech text-xs font-semibold text-[var(--ink-muted)]">
          Loading interactive project carousel…
        </p>
      </div>
    ),
  }
);

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

function getPreviewBadgeLabel(project: ProjectItem): string {
  const firstMedia = project.media[0];
  if (!firstMedia) return "Architecture Diagram";
  if (firstMedia.mediaKind === "video" || firstMedia.isAnimated) {
    return "Live Rollout Video";
  }
  return "Benchmark Chart";
}

function renderFormattedStatValue(value: string) {
  const match = value.match(/^(.+?)\s*(\([^)]+\))$/);
  if (!match) {
    return <span>{value}</span>;
  }
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1">
      <span>{match[1]}</span>
      <span className="whitespace-nowrap text-[11px] font-semibold text-[var(--ink-muted)]">
        {match[2]}
      </span>
    </span>
  );
}

function ProjectCard({
  project,
  expIndex,
  isActive,
  onOpenProject,
  alwaysDirectOpen = false,
}: {
  project: ProjectItem;
  expIndex: number;
  isActive: boolean;
  onOpenProject: (project: ProjectItem) => void;
  alwaysDirectOpen?: boolean;
}) {
  const firstMedia = project.media[0];
  const playLivePreview = isActive || alwaysDirectOpen;

  return (
    <article className="ink-card flex h-full flex-col overflow-hidden rounded-3xl">
      {/* Folder Top Tab Bar */}
      <div className="flex items-center justify-between border-b-2 border-[var(--border-soft)] bg-[var(--bg-beige)]/70 px-4 py-2.5">
        <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-bold text-[var(--ink-secondary)]">
          <FolderOpen
            className="h-3.5 w-3.5 text-[var(--accent-orange)]"
            aria-hidden="true"
          />
          <span>EXP-{String(expIndex + 1).padStart(2, "0")}</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--ink-secondary)]"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      {/* Visual Preview Thumbnail — every card is directly openable */}
      <div className="group relative h-40 w-full shrink-0 overflow-hidden border-b-2 border-[var(--border-soft)] bg-[#FAF6EE]">
        {firstMedia ? (
          playLivePreview &&
          firstMedia.mediaKind === "video" &&
          firstMedia.videoMp4 &&
          firstMedia.videoWebm &&
          firstMedia.posterSrc ? (
            <LazyProjectVideo
              mp4Src={firstMedia.videoMp4}
              webmSrc={firstMedia.videoWebm}
              posterSrc={firstMedia.posterSrc}
              alt={firstMedia.alt}
              width={firstMedia.width ?? 690}
              height={firstMedia.height ?? 340}
              objectFit={
                project.id === "continual-learning" ? "contain" : "cover"
              }
              className="transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <Image
              src={
                playLivePreview
                  ? firstMedia.src
                  : firstMedia.posterSrc ?? firstMedia.src
              }
              alt={firstMedia.alt}
              width={firstMedia.width ?? 1200}
              height={firstMedia.height ?? 720}
              sizes="(max-width: 768px) 92vw, 380px"
              className={`h-full w-full ${
                firstMedia.mediaKind === "chart" ||
                firstMedia.mediaKind === "diagram"
                  ? "object-contain p-1.5"
                  : "object-cover object-center"
              } transition-transform duration-300 group-hover:scale-[1.03]`}
            />
          )
        ) : (
          <ProjectSketchVisual sketchType={project.sketchType} />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 bottom-2 z-10 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)]/95 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[var(--ink-primary)] shadow-xs"
        >
          {getPreviewBadgeLabel(project)}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenProject(project);
          }}
          aria-label={`Open case study for ${project.title}`}
          className="absolute inset-0 z-20 cursor-pointer bg-transparent focus-visible:outline-offset-[-4px]"
        />
      </div>

      {/* Card Body */}
      <div className="flex min-h-0 flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="font-serif-display text-lg font-bold leading-snug text-[var(--ink-primary)] sm:text-xl">
            {project.shortTitle}
          </h3>
          <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
            {project.tagline}
          </p>

          <div className="mt-3 grid grid-cols-2 items-stretch gap-2">
            {project.metrics.slice(0, 2).map((m) => (
              <div
                key={m.label}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] px-2.5 py-2"
              >
                <div className="font-mono-tech text-xs font-extrabold leading-tight text-[var(--ink-primary)] sm:text-[13px]">
                  {renderFormattedStatValue(m.value)}
                </div>
                <div className="mt-1 text-[10.5px] font-medium leading-tight text-[var(--ink-muted)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3">
          <div className="flex flex-nowrap items-center gap-1.5 overflow-hidden">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="shrink-0 whitespace-nowrap rounded-md bg-[var(--bg-beige)] px-2 py-0.5 font-mono-tech text-[10.5px] font-medium text-[var(--ink-secondary)]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="shrink-0 whitespace-nowrap rounded-md border border-[var(--border-soft)] px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--ink-muted)]">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenProject(project);
              }}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-bold text-[var(--accent-orange)] hover:underline"
            >
              <span>Open Case Study</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1.5">
              <Link
                href={`/projects/${project.slug}`}
                onClick={(e) => e.stopPropagation()}
                aria-label={`Page — shareable link to ${project.shortTitle} case study`}
                className="inline-flex min-h-[32px] items-center rounded-lg border border-[var(--border-soft)] px-2 py-1 font-mono-tech text-[11px] font-semibold text-[var(--ink-muted)] hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
              >
                Page
              </Link>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Repo — ${project.shortTitle} on GitHub`}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-[var(--border-soft)] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[var(--ink-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
              >
                <GitBranch className="h-3 w-3" aria-hidden="true" />
                <span>Repo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const { theme } = useDeskTheme();
  const isDesktop = useIsDesktopViewport();
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<CircularCarouselHandle>(null);

  const count = projects.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const useCarousel = isDesktop && !prefersReduced;

  const carouselItems: CarouselProjectItem[] = projects.map((project) => ({
    id: project.id,
    title: project.shortTitle,
    subtitle: project.categories.join(" · "),
    project,
  }));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b-2 border-[var(--border-soft)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-orange)] uppercase">
              03 · Personal Engineering Lab
            </p>
            <h2
              id="projects-heading"
              className="text-balance mt-1 font-serif-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl"
            >
              Experiments &amp; systems I&apos;ve built
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {useCarousel
                ? "A few projects I've enjoyed building. Drag, focus the carousel and use Left/Right keys, or click any card to inspect the full case study."
                : "A few projects I've enjoyed building. Open any card to inspect architecture notes, benchmarks, and repositories."}
            </p>
          </div>
        </SectionReveal>

        {count > 0 && useCarousel && (
          <div className="mt-6">
            <div className="relative h-[500px] w-full sm:h-[595px]">
              <LazyCircularCarousel
                carouselRef={carouselRef}
                items={carouselItems}
                preset="orbit"
                intro="rise"
                cardWidth={352}
                aspectRatio={0.7}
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
                depthFade={theme === "night" ? 0.38 : 0.22}
                fadeColor={theme === "night" ? "#111722" : "#F7F3EB"}
                cornerRadius={24}
                captions
                showArrows
                onChange={setActiveIndex}
                onItemClick={(item) => onOpenProject(item.project)}
                renderItem={(item, idx, isActive) => (
                  <ProjectCard
                    project={item.project}
                    expIndex={idx}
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
                      className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 font-mono-tech text-[11px] font-bold transition-all ${
                        selected
                          ? "border-[var(--border-ink)] bg-[var(--ink-primary)] text-[var(--bg-paper)] shadow-[0_2px_0_var(--accent-orange)]"
                          : "border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full transition-colors ${
                          selected
                            ? "bg-[var(--accent-orange)]"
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

        {/* Plain accessible grid on mobile (< 768px) and when prefers-reduced-motion is active */}
        {count > 0 && !useCarousel && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                expIndex={idx}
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
}
