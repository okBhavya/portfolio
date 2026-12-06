"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-saas-grid flex min-h-dvh items-center justify-center bg-[var(--bg-paper)] px-4 py-16">
      <div className="saas-card w-full max-w-lg rounded-2xl p-7 text-center sm:p-10">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[var(--border-ink)] bg-[var(--accent-orange-soft)] px-3 py-1 font-mono-tech text-xs font-semibold text-[var(--accent-orange)]">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>UNEXPECTED ERROR</span>
        </div>

        <h1 className="font-display mt-5 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          Something hit a snag
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          An unexpected client rendering issue occurred. You can retry loading
          this view or return to the homepage.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="saas-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="saas-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
