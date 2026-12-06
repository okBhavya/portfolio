"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  GitBranch,
  Layers,
  X,
} from "lucide-react";
import { SITE_URL } from "@/data/profile";
import type { CaseStudyItem } from "@/data/projects";
import { ProjectMediaGallery } from "./ProjectMediaGallery";

interface ProjectModalProps {
  project: CaseStudyItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [copiedShareUrl, setCopiedShareUrl] = useState(false);

  useEffect(() => {
    if (!project) return;

    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const handleCopyShareUrl = async () => {
    if (!project) return;
    const shareUrl = `${
      typeof window !== "undefined" ? window.location.origin : SITE_URL
    }/projects/${project.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShareUrl(true);
      window.setTimeout(() => setCopiedShareUrl(false), 2000);
    } catch {
      // Ignore clipboard failure cleanly
    }
  };

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        onClick={onClose}
        className="backdrop-enter fixed inset-0 bg-[#09090B]/70 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="surface-enter saas-card relative z-10 max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl p-5 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-soft)] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-beige)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2
              id="case-study-title"
              className="text-balance font-display mt-2.5 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {project.tagline}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="saas-btn-secondary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Metrics Strip */}
        {project.metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-3.5"
              >
                <p className="font-mono-tech text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                  {m.value}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[var(--accent-green)]">
                  {m.label}
                </p>
                {m.context && (
                  <p className="mt-1 text-[11px] leading-snug text-[var(--ink-muted)]">
                    {m.context}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-5">
          <ProjectMediaGallery key={project.id} project={project} />
        </div>

        {/* 4-Stage GTM Structure */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4">
            <h3 className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
              01 · Context / Problem
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
              {project.contextProblem}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4">
            <h3 className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-blue)] uppercase">
              02 · Insight &amp; Discovery
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
              {project.insightDiscovery}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4">
            <h3 className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
              03 · GTM Strategy &amp; Execution
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
              {project.gtmExecution}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--accent-green-soft)]/50 p-4">
            <h3 className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
              04 · Outcome Summary
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
              {project.outcomeSummary}
            </p>
          </div>
        </div>

        {/* Execution Flow */}
        <div className="mt-6 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Layers
              className="h-4 w-4 text-[var(--accent-green)]"
              aria-hidden="true"
            />
            <h3 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
              Execution Sequence
            </h3>
          </div>
          <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.executionPipeline.map((node, idx) => (
              <div
                key={node.step}
                className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] font-bold text-[var(--accent-green)]">
                    {node.step}
                  </span>
                  {idx < project.executionPipeline.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[var(--ink-muted)] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h4 className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
                  {node.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {project.highlights.length > 0 && (
          <div className="mt-6">
            <h3 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
              Key Takeaways
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink-primary)]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-green)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-5">
          <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
            {project.role} · {project.timeline}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyShareUrl}
              className="saas-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              {copiedShareUrl ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[var(--accent-green)]"
                    aria-hidden="true"
                  />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Share Link</span>
                </>
              )}
            </button>
            <Link
              href={`/projects/${project.slug}`}
              className="saas-btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <span>Full Brief</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="saas-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect GitHub Repo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
