import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, FileText } from "lucide-react";
import { profileConfig } from "@/data/profile";

export default function NotFound() {
  return (
    <div className="bg-saas-grid flex min-h-dvh items-center justify-center bg-[var(--bg-paper)] px-4 py-16">
      <div className="saas-card w-full max-w-lg rounded-2xl p-7 text-center sm:p-10">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[var(--border-ink)] bg-[var(--bg-beige)] px-3 py-1 font-mono-tech text-xs font-semibold text-[var(--accent-green)]">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>404 · PAGE NOT FOUND</span>
        </div>

        <h1 className="font-display mt-5 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          This route doesn&apos;t exist on bhavya.me. Head back to the portfolio or open the case studies directly.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="saas-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/#case-studies"
            className="saas-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <span>Case Studies</span>
          </Link>
          <a
            href={profileConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-resume="404"
            className="saas-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <FileText className="h-4 w-4 text-[var(--accent-green)]" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
