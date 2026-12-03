"use client";

import React from "react";

export function StudyingScene() {
  return (
    <div className="bg-notebook-grid mt-6 overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-3">
      <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
        <span className="font-mono-tech text-[10px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
          Pilani Study Desk
        </span>
        <span className="font-hand text-sm font-semibold text-[var(--ink-muted)]">
          notes · textbooks · tea
        </span>
      </div>

      <svg
        viewBox="0 0 420 184"
        role="img"
        aria-label="Animated hand-drawn illustration of Bhavya Gupta studying at his desk with books, laptop, notebook, and a warm cup of tea"
        className="block h-auto w-full select-none"
      >
        <defs>
          <radialGradient id="studyLampHalo" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="studyLampCone" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Warm ambient halo & lamp light cone */}
        <circle
          cx="186"
          cy="94"
          r="98"
          fill="url(#studyLampHalo)"
          className="study-lamp-glow"
        />
        <polygon
          points="72,58 188,154 24,154"
          fill="url(#studyLampCone)"
          className="study-lamp-glow"
        />

        {/* Subtle wall sticky notes & math symbols */}
        <g opacity="0.72">
          <rect
            x="298"
            y="24"
            width="28"
            height="24"
            rx="3"
            transform="rotate(-4 312 36)"
            fill="#FDE68A"
            stroke="var(--ink-primary)"
            strokeWidth="1.5"
          />
          <path
            d="M304 34h16M304 40h11"
            stroke="#5E4924"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <rect
            x="336"
            y="28"
            width="26"
            height="22"
            rx="3"
            transform="rotate(5 349 39)"
            fill="#DCEAD8"
            stroke="var(--ink-primary)"
            strokeWidth="1.5"
          />
          <path
            d="M342 37h14M342 42h9"
            stroke="#2D5D46"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>

        {/* Gentle floating study sparks */}
        <g aria-hidden="true">
          <text
            x="148"
            y="42"
            fontSize="12"
            fontWeight="700"
            fill="var(--accent-blue)"
            className="study-spark-a font-mono-tech"
          >
            ∑
          </text>
          <text
            x="266"
            y="54"
            fontSize="10.5"
            fontWeight="700"
            fill="var(--accent-orange)"
            className="study-spark-b font-mono-tech"
          >
            &lt;/&gt;
          </text>
        </g>

        {/* Desk lamp (left) */}
        <g>
          <path
            d="M36 153V102l16-42 22-8"
            fill="none"
            stroke="var(--ink-primary)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="22"
            y="148"
            width="32"
            height="7"
            rx="3.5"
            fill="#3B4248"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
          />
          <path
            d="M64 46c8-9 24-7 30 5l-24 12c-7-4-9-11-6-17z"
            fill="#2D5D46"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="79" cy="59" r="4" fill="#FDE68A" />
        </g>

        {/* Character torso & resting left arm behind desk props */}
        <g>
          <path
            d="M174 154c2-26 14-42 42-42s42 16 44 42z"
            fill="#252B31"
            stroke="var(--ink-primary)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Left arm reaching toward notebook edge */}
          <path
            d="M180 124c-12 6-16 17-12 29h18c-1-9 2-16 10-21"
            fill="#C88A5A"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M178 118c-10 4-14 11-16 17l13 5c3-5 7-9 12-12"
            fill="#252B31"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Neck + animated focused head */}
        <g className="study-head-bob">
          <rect
            x="208"
            y="102"
            width="16"
            height="15"
            rx="5"
            fill="#BA7C4D"
            stroke="var(--ink-primary)"
            strokeWidth="1.6"
          />
          {/* Ears */}
          <ellipse
            cx="192"
            cy="83"
            rx="4.2"
            ry="6"
            fill="#C88A5A"
            stroke="var(--ink-primary)"
            strokeWidth="1.7"
          />
          <ellipse
            cx="240"
            cy="83"
            rx="4.2"
            ry="6"
            fill="#C88A5A"
            stroke="var(--ink-primary)"
            strokeWidth="1.7"
          />
          {/* Head */}
          <rect
            x="193"
            y="55"
            width="46"
            height="51"
            rx="21"
            fill="#D39666"
            stroke="var(--ink-primary)"
            strokeWidth="2"
          />
          {/* Signature wavy dark hair */}
          <path
            d="M191 77c-2-15 7-31 25-31 19 0 27 14 25 31-3-8-9-11-16-10-4-4-11-4-17 0-7-2-13 2-17 10z"
            fill="#1D2228"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M204 49c3-5 11-6 16-2 4-4 12-2 14 4"
            fill="#1D2228"
            stroke="var(--ink-primary)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Focused brows & blinking eyes looking slightly down at notes */}
          <path
            d="M203 75c3-2 6-2 9 0M221 75c3-2 6-2 9 0"
            fill="none"
            stroke="#1D2228"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <g className="study-eye-blink">
            <circle cx="207.5" cy="82" r="2.2" fill="#1D2228" />
            <circle cx="225.5" cy="82" r="2.2" fill="#1D2228" />
            <circle cx="208.2" cy="81.3" r="0.6" fill="#FFFFFF" />
            <circle cx="226.2" cy="81.3" r="0.6" fill="#FFFFFF" />
          </g>
          {/* Nose & quiet smile */}
          <path
            d="M216 83l-1 6c1 1 3 1 4 0"
            fill="none"
            stroke="#7A4C2C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M211 95c3 2.5 8 2.5 11 0"
            fill="none"
            stroke="#5C361E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        {/* Wooden study desk surface */}
        <rect
          x="10"
          y="153"
          width="400"
          height="10"
          rx="3"
          fill="#CFA16A"
          stroke="var(--ink-primary)"
          strokeWidth="2"
        />
        <rect
          x="16"
          y="163"
          width="388"
          height="15"
          rx="2"
          fill="#B68650"
          stroke="var(--ink-primary)"
          strokeWidth="2"
        />

        {/* Angled silver laptop on left side of desk */}
        <g>
          <polygon
            points="92,113 145,109 152,150 99,153"
            fill="#343D46"
            stroke="var(--ink-primary)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="97,117 141,113 147,147 103,149"
            fill="#1D2733"
          />
          {/* Animated code / plot lines on laptop screen */}
          <g className="study-screen-pulse" strokeLinecap="round" strokeWidth="1.8">
            <line x1="104" y1="124" x2="124" y2="122" stroke="#60A5FA" />
            <line x1="105" y1="130" x2="134" y2="128" stroke="#34D399" />
            <line x1="106" y1="136" x2="129" y2="134" stroke="#FBBF24" />
            <path
              d="M107 143l8-3 8 2 10-5"
              fill="none"
              stroke="#F97316"
            />
          </g>
          <polygon
            points="99,150 152,150 165,154 90,154"
            fill="#D4D8DD"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Open textbook & notebook center-right */}
        <g>
          <polygon
            points="178,144 228,141 278,144 282,154 174,154"
            fill="#FFFDF8"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line
            x1="228"
            y1="141"
            x2="228"
            y2="154"
            stroke="var(--ink-primary)"
            strokeWidth="1.6"
          />
          {/* Subtle notebook lines */}
          <path
            d="M188 147h30M187 150h26M237 147h28M237 150h22"
            stroke="#94A3B8"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Animated page-turn arc & ink jot */}
          <path
            d="M228 142c8-15 27-16 39-3l-36 5z"
            fill="#FFFDF8"
            stroke="var(--ink-primary)"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className="study-page-turn"
          />
          <line
            x1="238"
            y1="147"
            x2="262"
            y2="147"
            stroke="#B54B0D"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="study-ink-draw"
          />
        </g>

        {/* Right writing hand + animated mustard pencil */}
        <g className="study-pencil-write">
          <path
            d="M254 123c6 7 4 17-3 22"
            fill="none"
            stroke="#252B31"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle
            cx="248"
            cy="141"
            r="5.5"
            fill="#D39666"
            stroke="var(--ink-primary)"
            strokeWidth="1.7"
          />
          <g transform="translate(245 141) rotate(-32)">
            <rect
              x="-2.5"
              y="-14"
              width="5"
              height="16"
              rx="1"
              fill="#E09F24"
              stroke="var(--ink-primary)"
              strokeWidth="1.4"
            />
            <polygon
              points="-2.5,2 2.5,2 0,7"
              fill="#F3D9B1"
              stroke="var(--ink-primary)"
              strokeWidth="1.2"
            />
          </g>
        </g>

        {/* Stacked books (far right) */}
        <g>
          <rect
            x="336"
            y="141"
            width="52"
            height="12"
            rx="2.5"
            fill="#2D5D46"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
          />
          <line x1="344" y1="147" x2="378" y2="147" stroke="#A7F3D0" strokeWidth="1.4" />
          <rect
            x="342"
            y="130"
            width="44"
            height="11"
            rx="2.5"
            fill="#B54B0D"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
          />
          <line x1="349" y1="135.5" x2="376" y2="135.5" stroke="#FDE68A" strokeWidth="1.3" />
        </g>

        {/* Steaming tea cup (right of notebook) */}
        <g>
          <path
            d="M300 132c0-3 3-5 1.5-8"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="tea-steam-a"
          />
          <path
            d="M307 132c2-3 0-6 2-9"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="tea-steam-b"
          />
          <path
            d="M316 141h4a3.5 3.5 0 0 1 0 7h-4"
            fill="none"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M294 137h22v10a6 6 0 0 1-6 6h-10a6 6 0 0 1-6-6z"
            fill="#FFF9EF"
            stroke="var(--ink-primary)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line
            x1="297"
            y1="140"
            x2="313"
            y2="140"
            stroke="#C26D27"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
