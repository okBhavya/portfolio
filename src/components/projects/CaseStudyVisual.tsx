"use client";

import React from "react";
import type { CaseStudyVisualType } from "@/data/projects";

export function CaseStudyVisual({
  visualType,
}: {
  visualType: CaseStudyVisualType;
}) {
  switch (visualType) {
    case "studydeck":
      return (
        <svg
          viewBox="0 0 420 140"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="420" height="140" fill="var(--bg-beige)" />
          {/* Left: Stalled launch diagnosis */}
          <rect
            x="18"
            y="24"
            width="104"
            height="92"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-ink)"
            strokeWidth="1.2"
          />
          <text
            x="30"
            y="45"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-orange)"
          >
            V2 AUDIT
          </text>
          <text
            x="30"
            y="63"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Stalled Launch
          </text>
          <text
            x="30"
            y="80"
            fontSize="8.5"
            fontFamily="sans-serif"
            fill="var(--ink-muted)"
          >
            Scattered links
          </text>
          <text
            x="30"
            y="94"
            fontSize="8.5"
            fontFamily="sans-serif"
            fill="var(--ink-muted)"
          >
            High bounce
          </text>

          <path
            d="M126 70 H148"
            stroke="var(--border-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon points="148,66 155,70 148,74" fill="var(--ink-muted)" />

          {/* Center: Unified Exam Prep Positioning */}
          <rect
            x="158"
            y="18"
            width="126"
            height="104"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--accent-green)"
            strokeWidth="1.5"
          />
          <text
            x="170"
            y="38"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-green)"
          >
            UNIFIED HUB
          </text>
          <rect
            x="170"
            y="48"
            width="102"
            height="18"
            rx="5"
            fill="var(--accent-green-soft)"
          />
          <text
            x="221"
            y="60"
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fontFamily="sans-serif"
            fill="var(--accent-green)"
          >
            Past Year Papers
          </text>
          <rect
            x="170"
            y="71"
            width="102"
            height="18"
            rx="5"
            fill="var(--bg-beige)"
          />
          <text
            x="221"
            y="83"
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Video Lectures
          </text>
          <rect
            x="170"
            y="94"
            width="102"
            height="18"
            rx="5"
            fill="var(--bg-beige)"
          />
          <text
            x="221"
            y="106"
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Curated Notes
          </text>

          <path
            d="M288 70 H308"
            stroke="var(--border-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon points="308,66 315,70 308,74" fill="var(--accent-green)" />

          {/* Right: Relaunch Channels */}
          <rect
            x="318"
            y="24"
            width="84"
            height="92"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-ink)"
            strokeWidth="1.2"
          />
          <text
            x="330"
            y="45"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-blue)"
          >
            GTM PUSH
          </text>
          <text
            x="330"
            y="65"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Exam Timing
          </text>
          <text
            x="330"
            y="82"
            fontSize="8.5"
            fontFamily="sans-serif"
            fill="var(--ink-muted)"
          >
            Clean 1st-run
          </text>
          <text
            x="330"
            y="96"
            fontSize="8.5"
            fontFamily="sans-serif"
            fill="var(--ink-muted)"
          >
            onboarding
          </text>
        </svg>
      );

    case "su-app":
      return (
        <svg
          viewBox="0 0 420 140"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="420" height="140" fill="var(--bg-beige)" />
          {/* 5,000+ Cohort Bars */}
          <rect
            x="18"
            y="20"
            width="148"
            height="100"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-ink)"
            strokeWidth="1.2"
          />
          <text
            x="30"
            y="39"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--ink-muted)"
          >
            RFM COHORTS (5,000+)
          </text>
          <rect x="30" y="49" width="108" height="10" rx="4" fill="var(--accent-green)" />
          <rect x="30" y="65" width="84" height="10" rx="4" fill="var(--accent-blue)" />
          <rect x="30" y="81" width="60" height="10" rx="4" fill="var(--accent-orange)" />
          <rect x="30" y="97" width="44" height="10" rx="4" fill="var(--border-ink)" />

          <path
            d="M170 70 H190"
            stroke="var(--border-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon points="190,66 197,70 190,74" fill="var(--accent-green)" />

          {/* Center: Churn Model Trigger */}
          <rect
            x="200"
            y="20"
            width="102"
            height="100"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--accent-green)"
            strokeWidth="1.4"
          />
          <text
            x="212"
            y="39"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-green)"
          >
            PROPENSITY
          </text>
          <text
            x="212"
            y="60"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Low-Balance
          </text>
          <text
            x="212"
            y="74"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Detection
          </text>
          <rect
            x="212"
            y="87"
            width="78"
            height="20"
            rx="5"
            fill="var(--accent-green-soft)"
          />
          <text
            x="251"
            y="100"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-green)"
          >
            A/B Nudge
          </text>

          <path
            d="M306 70 H322"
            stroke="var(--border-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon points="322,66 329,70 322,74" fill="var(--accent-green)" />

          {/* Outcome box */}
          <rect
            x="332"
            y="20"
            width="70"
            height="100"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-ink)"
            strokeWidth="1.2"
          />
          <text
            x="367"
            y="54"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fontFamily="monospace"
            fill="var(--ink-primary)"
          >
            ₹12 Cr+
          </text>
          <text
            x="367"
            y="72"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="sans-serif"
            fill="var(--ink-muted)"
          >
            Weekly
          </text>
          <text
            x="367"
            y="84"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="sans-serif"
            fill="var(--ink-muted)"
          >
            Repeat
          </text>
          <text
            x="367"
            y="96"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="var(--accent-green)"
          >
            Retention
          </text>
        </svg>
      );

    case "customer-intel":
      return (
        <svg
          viewBox="0 0 420 140"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="420" height="140" fill="var(--bg-beige)" />
          {/* Funnel stages */}
          <rect
            x="18"
            y="20"
            width="138"
            height="100"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-ink)"
            strokeWidth="1.2"
          />
          <text
            x="30"
            y="38"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-blue)"
          >
            DUCKDB FUNNEL
          </text>
          <text
            x="30"
            y="58"
            fontSize="13"
            fontWeight="800"
            fontFamily="monospace"
            fill="var(--ink-primary)"
          >
            42.4M Events
          </text>
          <text
            x="30"
            y="75"
            fontSize="9.5"
            fontFamily="monospace"
            fill="var(--ink-muted)"
          >
            3.02M Users Audited
          </text>
          <rect
            x="30"
            y="88"
            width="112"
            height="18"
            rx="5"
            fill="var(--accent-blue-soft)"
          />
          <text
            x="86"
            y="100"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-blue)"
          >
            7 RFM Archetypes
          </text>

          <path
            d="M160 70 H178"
            stroke="var(--border-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon points="178,66 185,70 178,74" fill="var(--accent-green)" />

          {/* Propensity + EV Curve */}
          <rect
            x="188"
            y="20"
            width="116"
            height="100"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--accent-green)"
            strokeWidth="1.4"
          />
          <text
            x="200"
            y="38"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-green)"
          >
            PROPENSITY LIFT
          </text>
          <path
            d="M202 98 C222 94, 240 52, 290 48"
            fill="none"
            stroke="var(--accent-green)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line
            x1="202"
            y1="98"
            x2="290"
            y2="82"
            stroke="var(--border-ink)"
            strokeDasharray="3 3"
            strokeWidth="1.4"
          />
          <text
            x="200"
            y="112"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--ink-primary)"
          >
            AUC 0.682 vs 0.519
          </text>

          <path
            d="M308 70 H322"
            stroke="var(--border-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon points="322,66 329,70 322,74" fill="var(--accent-green)" />

          {/* CUPED readout */}
          <rect
            x="332"
            y="20"
            width="70"
            height="100"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-ink)"
            strokeWidth="1.2"
          />
          <text
            x="367"
            y="48"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-orange)"
          >
            CUPED
          </text>
          <text
            x="367"
            y="72"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fontFamily="monospace"
            fill="var(--ink-primary)"
          >
            -17.1%
          </text>
          <text
            x="367"
            y="88"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="sans-serif"
            fill="var(--ink-muted)"
          >
            Variance
          </text>
          <text
            x="367"
            y="102"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-green)"
          >
            +$310K EV
          </text>
        </svg>
      );

    case "agrigyan":
    default:
      return (
        <svg
          viewBox="0 0 420 140"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="420" height="140" fill="var(--bg-beige)" />
          {/* 3-Day Field Discovery */}
          <rect
            x="18"
            y="22"
            width="112"
            height="96"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-ink)"
            strokeWidth="1.2"
          />
          <text
            x="30"
            y="42"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-orange)"
          >
            FIELD SURVEY
          </text>
          <text
            x="30"
            y="62"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            3-Day Farm
          </text>
          <text
            x="30"
            y="77"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Interviews
          </text>
          <text
            x="30"
            y="98"
            fontSize="8.5"
            fontFamily="sans-serif"
            fill="var(--ink-muted)"
          >
            Risk &amp; input gaps
          </text>

          <path
            d="M134 70 H152"
            stroke="var(--border-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon points="152,66 159,70 152,74" fill="var(--accent-green)" />

          {/* Center Advisory Engine */}
          <rect
            x="162"
            y="18"
            width="124"
            height="104"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--accent-green)"
            strokeWidth="1.5"
          />
          <text
            x="174"
            y="38"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-green)"
          >
            AGRIGYAN MVP
          </text>
          <rect
            x="174"
            y="48"
            width="100"
            height="18"
            rx="5"
            fill="var(--accent-green-soft)"
          />
          <text
            x="224"
            y="60"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="sans-serif"
            fill="var(--accent-green)"
          >
            Season + Land Fit
          </text>
          <rect
            x="174"
            y="71"
            width="100"
            height="18"
            rx="5"
            fill="var(--bg-beige)"
          />
          <text
            x="224"
            y="83"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Seed + Fertilizer
          </text>
          <rect
            x="174"
            y="94"
            width="100"
            height="18"
            rx="5"
            fill="var(--bg-beige)"
          />
          <text
            x="224"
            y="106"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Local Climate Cues
          </text>

          <path
            d="M290 70 H308"
            stroke="var(--border-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon points="308,66 315,70 308,74" fill="var(--accent-green)" />

          {/* Right Outcome */}
          <rect
            x="318"
            y="22"
            width="84"
            height="96"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-ink)"
            strokeWidth="1.2"
          />
          <text
            x="330"
            y="42"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="var(--accent-green)"
          >
            VALUE PROP
          </text>
          <text
            x="330"
            y="64"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Lower Yield
          </text>
          <text
            x="330"
            y="78"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="var(--ink-primary)"
          >
            Volatility +
          </text>
          <text
            x="330"
            y="94"
            fontSize="9"
            fontWeight="700"
            fontFamily="sans-serif"
            fill="var(--accent-green)"
          >
            Crop Insurance
          </text>
        </svg>
      );
  }
}
