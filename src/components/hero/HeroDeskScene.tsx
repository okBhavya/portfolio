"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useDeskTheme } from "@/components/ThemeProvider";

export type DeskObjectId =
  | "pinboard"
  | "window"
  | "console"
  | "books"
  | "laptop";

interface DeskHotspot {
  id: DeskObjectId;
  label: string;
  points: string;
  target?: string;
}

const DESK_WIDTH = 1376;
const DESK_HEIGHT = 768;

const HOTSPOTS: DeskHotspot[] = [
  {
    id: "pinboard",
    label: "Desk pinboard — jump to Selected Work",
    points: "55,44 521,44 521,385 55,385",
    target: "#work",
  },
  {
    id: "window",
    label: "BITS clock tower window — switch Day or Night theme",
    points: "889,34 1318,34 1318,471 1126,471 1112,385 959,385 889,434",
  },
  {
    id: "console",
    label: "Mini console — play Tetris",
    points: "458,548 554,548 554,698 418,698 418,622 458,622",
    target: "/play",
  },
  {
    id: "books",
    label: "Textbooks — jump to Education",
    points: "82,535 307,535 307,612 398,612 398,715 82,715",
    target: "#education",
  },
  {
    id: "laptop",
    label: "Laptop — jump to Skills",
    points: "557,482 846,482 846,680 557,680",
    target: "#skills",
  },
];

export const HeroDeskScene = React.memo(function HeroDeskScene() {
  const { theme, toggleTheme } = useDeskTheme();
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const isNight = theme === "night";

  const activate = (spot: DeskHotspot) => {
    if (spot.id === "window") {
      toggleTheme();
      return;
    }
    if (spot.target?.startsWith("#")) {
      const el = document.getElementById(spot.target.slice(1));
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[320px] select-none sm:max-w-[460px] lg:max-w-[520px]"
      onPointerLeave={() => setHoveredLabel(null)}
    >
      <div className="hero-stage hero-desk-feather relative w-full overflow-hidden">
        {!isNight ? (
          <Image
            src="/hero/desk-day-v8.png"
            width={DESK_WIDTH}
            height={DESK_HEIGHT}
            priority
            decoding="async"
            sizes="(max-width: 640px) 320px, (max-width: 1024px) 460px, 520px"
            draggable={false}
            alt="Illustrated workspace with Bhavya Gupta at his laptop, a project pinboard, a mini game console, and the BITS Pilani clock tower outside the window"
            className="block h-full w-full object-cover"
          />
        ) : (
          <Image
            src="/hero/desk-night-v9.png"
            width={DESK_WIDTH}
            height={DESK_HEIGHT}
            priority
            decoding="async"
            sizes="(max-width: 640px) 320px, (max-width: 1024px) 460px, 520px"
            draggable={false}
            alt="Night-mode workspace illustration with Bhavya resting beside a glowing mini console, reading owl, and the BITS Pilani clock tower window"
            className="block h-full w-full object-cover"
          />
        )}

        <svg
          viewBox={`0 0 ${DESK_WIDTH} ${DESK_HEIGHT}`}
          className="absolute inset-0 z-10 h-full w-full"
          aria-label="Desk shortcuts"
        >
          {HOTSPOTS.map((spot) => {
            const label =
              spot.id === "window"
                ? isNight
                  ? "BITS clock tower window — switch to light mode"
                  : "BITS clock tower window — switch to dark mode"
                : spot.label;
            if (spot.target === "/play") {
              return (
                <a
                  key={spot.id}
                  href="/play"
                  aria-label={label}
                  className="hero-svg-hotspot"
                  onPointerEnter={() => setHoveredLabel(label)}
                  onFocus={() => setHoveredLabel(label)}
                  onBlur={() => setHoveredLabel(null)}
                >
                  <polygon
                    points={spot.points}
                    fill="transparent"
                    stroke="none"
                    className="hero-svg-shape"
                  />
                </a>
              );
            }
            return (
              <g
                key={spot.id}
                role="button"
                tabIndex={0}
                aria-label={label}
                aria-pressed={spot.id === "window" ? isNight : undefined}
                className="hero-svg-hotspot"
                onPointerEnter={() => setHoveredLabel(label)}
                onFocus={() => setHoveredLabel(label)}
                onBlur={() => setHoveredLabel(null)}
                onClick={() => activate(spot)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    activate(spot);
                  }
                }}
              >
                <polygon
                  points={spot.points}
                  fill="transparent"
                  stroke="none"
                  className="hero-svg-shape"
                />
              </g>
            );
          })}
        </svg>

        {hoveredLabel && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)]/95 px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] shadow-sm"
          >
            {hoveredLabel}
          </div>
        )}
      </div>
    </div>
  );
});
