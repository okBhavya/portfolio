"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Gamepad2 } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";

function TetrisLoadingShell() {
  return (
    <div className="saas-card flex min-h-[580px] flex-col items-center justify-center rounded-2xl bg-[var(--bg-paper)] p-6 text-center">
      <p className="font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-green)] uppercase">
        Interactive Playground
      </p>
      <p className="mt-2 font-display text-2xl font-bold text-[var(--ink-primary)]">
        Loading Tetris…
      </p>
    </div>
  );
}

const LazyTetrisGame = dynamic(
  () => import("./TetrisGame").then((mod) => mod.TetrisGame),
  {
    ssr: false,
    loading: () => <TetrisLoadingShell />,
  }
);

export const PlaygroundSection = React.memo(function PlaygroundSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldLoadGame, setShouldLoadGame] = useState(false);

  useEffect(() => {
    if (shouldLoadGame) return;

    const triggerLoad = () => setShouldLoadGame(true);

    if (
      typeof window !== "undefined" &&
      (window.location.hash === "#playground" ||
        typeof IntersectionObserver === "undefined")
    ) {
      const rafId = window.requestAnimationFrame(triggerLoad);
      return () => window.cancelAnimationFrame(rafId);
    }

    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerLoad();
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );

    const onHashChange = () => {
      if (window.location.hash === "#playground") {
        triggerLoad();
      }
    };

    observer.observe(el);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [shouldLoadGame]);

  return (
    <section
      ref={sectionRef}
      id="playground"
      aria-labelledby="playground-heading"
      className="cv-deferred border-b border-[var(--border-soft)] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
                <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive Playground</span>
              </p>
              <h2
                id="playground-heading"
                className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
              >
                Play Tetris
              </h2>
            </div>
            <p className="font-hand text-xl text-[var(--accent-blue)]">
              Tune speed, shadow guide, rising rows &amp; pentominoes!
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.05}>
          <div className="mt-8">
            {shouldLoadGame ? <LazyTetrisGame /> : <TetrisLoadingShell />}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
});
