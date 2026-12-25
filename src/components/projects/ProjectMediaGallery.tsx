"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { CaseStudyItem } from "@/data/projects";

export function ProjectMediaGallery({ project }: { project: CaseStudyItem }) {
  const [mediaSelection, setMediaSelection] = useState<{
    projectId: string;
    index: number;
  }>({ projectId: project.id, index: 0 });

  const activeMediaIdx =
    mediaSelection.projectId === project.id ? mediaSelection.index : 0;

  const activeMedia =
    project.media.length > 0
      ? project.media[activeMediaIdx] ?? project.media[0]
      : null;

  if (!activeMedia) return null;

  return (
    <figure className="my-8">
      <div className="relative h-[260px] w-full overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[#ffffff] sm:h-[400px]">
        <Image
          src={activeMedia.src}
          alt={activeMedia.alt}
          fill
          loading="lazy"
          decoding="async"
          sizes="(max-width: 960px) 94vw, 896px"
          className="object-contain p-2"
        />
      </div>
      <figcaption className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
        {activeMedia.caption}
      </figcaption>
      {project.media.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {project.media.map((item, idx) => {
            const isSelected = idx === activeMediaIdx;
            return (
              <button
                key={item.src}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setMediaSelection({
                    projectId: project.id,
                    index: idx,
                  })
                }
                className={`min-h-[44px] rounded-lg border px-4 font-mono-tech text-xs font-semibold transition-colors duration-150 ${
                  isSelected
                    ? "border-[var(--cta-primary)] bg-[var(--cta-primary)] text-[var(--cta-primary-text)]"
                    : "border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--ink-primary)]"
                }`}
              >
                Chart {idx + 1}
              </button>
            );
          })}
        </div>
      )}
    </figure>
  );
}
