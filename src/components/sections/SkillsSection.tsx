import React from "react";
import Link from "next/link";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-soft)] bg-[var(--bg-surface)] py-14 sm:py-20"
    >
      {/* Keep legacy #playbook and #pillars anchors working */}
      <span id="playbook" aria-hidden="true" className="scroll-mt-20" />
      <span id="pillars" aria-hidden="true" className="scroll-mt-20" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
            Skills
          </p>
          <h2
            id="skills-heading"
            className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
          >
            What I work with
          </h2>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="border-t border-[var(--border-ink)] pt-4"
            >
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {group.title}
              </h3>
              <ul className="mt-3 divide-y divide-[var(--border-soft)]">
                {group.items.map((item) => (
                  <li key={item.name} className="py-2.5">
                    <Link
                      href={item.href}
                      className="group flex min-h-[36px] items-center justify-between gap-3 text-sm text-[var(--ink-primary)] transition-colors duration-150 hover:text-[var(--accent-green)]"
                    >
                      <span className="font-medium">{item.name}</span>
                      <span className="shrink-0 font-mono-tech text-xs text-[var(--ink-muted)] group-hover:text-[var(--accent-green)]">
                        {item.proofLabel} →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
