"use client";

import React, { useState } from "react";
import { suttProductPlaybook } from "@/data/experience";

export function SuAppCohortExplorer() {
  const [selectedId, setSelectedId] = useState<string>(suttProductPlaybook[0].id);
  const active =
    suttProductPlaybook.find((c) => c.id === selectedId) ??
    suttProductPlaybook[0];

  return (
    <div className="my-8 border-y border-[var(--border-ink)] py-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Behavioral cohort selector
        </h3>
        <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
          Pick a segment to inspect the action
        </span>
      </div>

      <div
        role="group"
        aria-label="SU App behavioral cohorts"
        className="mt-4 flex flex-wrap gap-2 border-b border-[var(--border-soft)] pb-3"
      >
        {suttProductPlaybook.map((row) => {
          const isSelected = row.id === active.id;
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => setSelectedId(row.id)}
              aria-pressed={isSelected}
              className={`min-h-[44px] rounded-lg px-3.5 text-sm font-medium transition-colors duration-150 ${
                isSelected
                  ? "bg-[var(--cta-primary)] text-[var(--cta-primary-text)]"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-beige)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {row.cohort}
            </button>
          );
        })}
      </div>

      <dl className="mt-5 grid gap-5 sm:grid-cols-3">
        <div>
          <dt className="font-mono-tech text-xs font-semibold text-[var(--ink-muted)] uppercase">
            Signal ({active.share})
          </dt>
          <dd className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
            {active.pattern}
          </dd>
        </div>
        <div>
          <dt className="font-mono-tech text-xs font-semibold text-[var(--accent-green)] uppercase">
            Action
          </dt>
          <dd className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
            {active.productAction}
          </dd>
        </div>
        <div>
          <dt className="font-mono-tech text-xs font-semibold text-[var(--ink-muted)] uppercase">
            Experiment
          </dt>
          <dd className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
            {active.experimentHypothesis}
          </dd>
        </div>
      </dl>
    </div>
  );
}
