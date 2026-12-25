import React from "react";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-soft)] bg-[var(--bg-paper)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
          >
            Roles and leadership
          </h2>
        </div>

        <ol className="mt-8 divide-y divide-[var(--border-soft)] border-t border-[var(--border-soft)]">
          {experiences.map((exp) => (
            <li
              key={exp.id}
              className="grid gap-3 py-6 sm:grid-cols-[200px_1fr] sm:gap-8 sm:py-7"
            >
              <div>
                <p className="font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
                  {exp.period}
                </p>
                {exp.location && (
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    {exp.location}
                  </p>
                )}
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
                  {exp.organization}
                </p>
                <ul className="mt-3 space-y-2 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-green)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
