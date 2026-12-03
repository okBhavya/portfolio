"use client";

import React, { useEffect, useRef, useState } from "react";

export const StudyingScene = React.memo(function StudyingScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    let inView = true;
    let docHidden = typeof document !== "undefined" ? document.hidden : false;

    const syncPause = () => {
      setPaused(!inView || docHidden);
    };

    const onVisibility = () => {
      docHidden = document.hidden;
      syncPause();
    };

    document.addEventListener("visibilitychange", onVisibility);

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = Boolean(entry?.isIntersecting);
          syncPause();
        },
        { threshold: 0.02 }
      );
      observer.observe(node);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-paused={paused ? "true" : undefined}
      className="studying-card bg-notebook-grid mt-6 overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-3"
    >
      <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
        <span className="font-mono-tech text-[10px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
          Pilani Study Desk
        </span>
        <span className="font-hand text-sm font-semibold text-[var(--ink-muted)]">
          notes · textbooks · tea
        </span>
      </div>

      <svg
        viewBox="0 0 420 192"
        role="img"
        aria-label="Animated hand-drawn illustration of Bhavya Gupta studying at his desk with books, laptop, notebook, and a warm cup of tea"
        className="block h-auto w-full select-none"
      >
        <defs>
          {/* Day Mode sunlit wash & ambient lamp softness */}
          <linearGradient id="studyDaySunSlant" x1="0" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>

          {/* Night Mode deep ambient wash & cozy warm desk-lamp spotlight */}
          <linearGradient id="studyNightBackdrop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0D1422" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#162033" stopOpacity="0.24" />
          </linearGradient>
          <radialGradient id="studyNightLampHalo" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.44" />
            <stop offset="52%" stopColor="#F59E0B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="studyNightLampCone" x1="0" y1="0" x2="0.45" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.44" />
            <stop offset="68%" stopColor="#FBBF24" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="studyScreenGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Theme-tuned atmospheric backdrop & lighting layers */}
        <g aria-hidden="true">
          <g className="studying-day-only">
            <polygon
              points="0,0 198,0 288,162 28,162"
              fill="url(#studyDaySunSlant)"
              className="study-lamp-glow"
            />
          </g>

          <g className="studying-night-only">
            <rect
              x="0"
              y="0"
              width="420"
              height="162"
              rx="8"
              fill="url(#studyNightBackdrop)"
            />
            {/* Cozy distant evening window starlights behind upper right wall */}
            <circle cx="386" cy="24" r="1.4" fill="#E2ECFF" className="window-star-a" />
            <circle cx="364" cy="18" r="1.1" fill="#FDE68A" className="window-star-b" />
            <circle cx="400" cy="40" r="1.2" fill="#E2ECFF" className="window-star-b" />
            <circle
              cx="198"
              cy="98"
              r="116"
              fill="url(#studyNightLampHalo)"
              className="study-lamp-glow"
            />
            <polygon
              points="68,64 252,162 18,162"
              fill="url(#studyNightLampCone)"
              className="study-lamp-glow"
            />
            <ellipse cx="144" cy="134" rx="48" ry="34" fill="url(#studyScreenGlow)" />
          </g>
        </g>

        {/* Pinned studio notes + organic floating study sparks (decorative) */}
        <g aria-hidden="true">
          <g className="study-note-tilt" opacity="0.86">
            <rect
              x="292"
              y="22"
              width="32"
              height="27"
              rx="3"
              transform="rotate(-4 308 35)"
              fill="#F7E5A3"
              stroke="var(--border-ink)"
              strokeWidth="1.6"
            />
            <circle cx="307" cy="24" r="2.1" fill="#B54B0D" />
            <path
              d="M298 33h19M298 39h14M298 44h10"
              stroke="#6B5329"
              strokeWidth="1.35"
              strokeLinecap="round"
            />

            <rect
              x="334"
              y="29"
              width="30"
              height="25"
              rx="3"
              transform="rotate(5 349 41)"
              fill="#DCEAD8"
              stroke="var(--border-ink)"
              strokeWidth="1.6"
            />
            <circle cx="348" cy="30" r="2.1" fill="#1B5745" />
            <path
              d="M340 38h16M340 44h11"
              stroke="#1B5745"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </g>

          <text
            x="150"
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

        {/* Articulated emerald architect desk lamp (left) */}
        <g aria-hidden="true">
          <path
            d="M36 158V104l16-43 21-8"
            fill="none"
            stroke="var(--border-ink)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="52"
            cy="61"
            r="3"
            fill="#9CA3AF"
            stroke="var(--border-ink)"
            strokeWidth="1.4"
          />
          <rect
            x="22"
            y="153"
            width="30"
            height="7"
            rx="3.5"
            fill="#343D46"
            stroke="var(--border-ink)"
            strokeWidth="1.8"
          />
          <path
            d="M62 48c8-9 25-7 31 5l-24 12c-8-4-10-11-7-17z"
            fill="#285843"
            stroke="var(--border-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M68 51c5-4 12-4 17 0"
            fill="none"
            stroke="#599B7B"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="78" cy="61" r="4.2" fill="#FDE68A" />
        </g>

        {/* Unified Torso & Connected Shoulder Silhouette */}
        <g>
          <path
            d="M167 161c3-25 14-41 34-45 6-2 22-2 28 0 21 4 32 20 35 45z"
            fill="#242A30"
            stroke="var(--border-ink)"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Subtle crewneck collar & fabric fold lines */}
          <path
            d="M202 117c7 7 19 7 26 0"
            fill="none"
            stroke="#3E4852"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M192 140c4 3 10 4 16 3M228 139c4 2 8 2 13 0"
            fill="none"
            stroke="#39434C"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Night warm rim lighting on shoulders */}
          <path
            d="M174 134c4-9 12-15 24-18"
            fill="none"
            stroke="#FDE68A"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="studying-night-only"
          />
        </g>

        {/* Head & Neck with gentle natural bobbing and periodic eye blinks */}
        <g className="study-head-bob">
          <rect
            x="207"
            y="102"
            width="16"
            height="17"
            rx="6"
            fill="#BA7C4D"
            stroke="var(--border-ink)"
            strokeWidth="1.7"
          />
          <ellipse
            cx="191"
            cy="83"
            rx="4.4"
            ry="6.2"
            fill="#C88A5A"
            stroke="var(--border-ink)"
            strokeWidth="1.8"
          />
          <ellipse
            cx="239"
            cy="83"
            rx="4.4"
            ry="6.2"
            fill="#C88A5A"
            stroke="var(--border-ink)"
            strokeWidth="1.8"
          />
          <rect
            x="192"
            y="54"
            width="46"
            height="52"
            rx="21"
            fill="#D49666"
            stroke="var(--border-ink)"
            strokeWidth="2.1"
          />
          {/* Warm cheek softness */}
          <ellipse cx="201" cy="89" rx="3.4" ry="2" fill="#C4744F" opacity="0.32" />
          <ellipse cx="229" cy="89" rx="3.4" ry="2" fill="#C4744F" opacity="0.32" />

          {/* Signature textured dark hair with crisp ink highlights */}
          <path
            d="M190 77c-2-16 7-32 25-32 19 0 28 15 25 32-3-8-9-11-16-10-4-4-11-4-17 0-7-2-13 2-17 10z"
            fill="#1D2228"
            stroke="var(--border-ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M203 48c4-5 12-6 17-2 5-4 12-2 14 4M202 60c7-4 18-4 26 1"
            fill="none"
            stroke="#3E4752"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Brows, blinking eyes & quiet focused expression */}
          <path
            d="M202 74c3-2 6-2 9 0M220 74c3-2 6-2 9 0"
            fill="none"
            stroke="#1D2228"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <g className="study-eye-blink">
            <circle cx="206.5" cy="81.5" r="2.3" fill="#1D2228" />
            <circle cx="224.5" cy="81.5" r="2.3" fill="#1D2228" />
            <circle cx="207.2" cy="80.8" r="0.65" fill="#FFFFFF" />
            <circle cx="225.2" cy="80.8" r="0.65" fill="#FFFFFF" />
          </g>
          <path
            d="M215 83l-1 6c1 1 3 1 4 0"
            fill="none"
            stroke="#7A4C2C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M210 95c3 2.6 8 2.6 11 0"
            fill="none"
            stroke="#5C361E"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </g>

        {/* Wooden desk tabletop & apron bezel matching hero workdesk */}
        <g>
          <rect
            x="10"
            y="159"
            width="400"
            height="10"
            rx="3"
            fill="#D4A46D"
            stroke="var(--border-ink)"
            strokeWidth="2.1"
          />
          <rect
            x="16"
            y="169"
            width="388"
            height="15"
            rx="2"
            fill="#B7854E"
            stroke="var(--border-ink)"
            strokeWidth="2.1"
          />
          {/* Subtle wood grain ink accents */}
          <path
            d="M36 164h48M152 164h44M304 164h64M64 176h74M236 176h86"
            stroke="#8E6234"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.5"
          />
          {/* Warm Night-mode edge glow along desk lip */}
          <line
            x1="28"
            y1="160.5"
            x2="245"
            y2="160.5"
            stroke="#FDE68A"
            strokeOpacity="0.4"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="studying-night-only"
          />
        </g>

        {/* Silver Laptop on Left Side of Desk */}
        <g aria-hidden="true">
          <polygon
            points="92,115 147,111 154,155 99,158"
            fill="#343D46"
            stroke="var(--border-ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon points="97,119 143,115 149,151 103,154" fill="#192330" />
          <g className="study-screen-pulse" strokeLinecap="round" strokeWidth="1.8">
            <line x1="104" y1="126" x2="124" y2="124" stroke="#60A5FA" />
            <line x1="105" y1="132" x2="134" y2="130" stroke="#34D399" />
            <line x1="106" y1="138" x2="129" y2="136" stroke="#FBBF24" />
            <path d="M107 145l8-3 8 2 11-5" fill="none" stroke="#F97316" />
          </g>
          <polygon
            points="99,155 154,155 166,159 90,159"
            fill="#D4D8DD"
            stroke="var(--border-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </g>

        {/* Left Arm seamlessly extending from Left Shoulder to Desk Edge */}
        <g aria-hidden="true">
          <path
            d="M174 128c-6 8-7 17-3 24l18 2c-2-7 1-14 7-19z"
            fill="#242A30"
            stroke="var(--border-ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M174 150h19c4 0 7 4 5 8h-20c-5 0-8-4-4-8z"
            fill="#D49666"
            stroke="var(--border-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Open Ruled Notebook + Subtle Corner Page Flutter */}
        <g aria-hidden="true">
          <polygon
            points="178,147 228,144 278,147 283,159 173,159"
            fill="#FFFDF8"
            stroke="var(--border-ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line
            x1="228"
            y1="144"
            x2="228"
            y2="159"
            stroke="var(--border-ink)"
            strokeWidth="1.6"
          />
          {/* Left page lines */}
          <path
            d="M186 150h31M185 154h28M236 150h28"
            stroke="#94A3B8"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Animated ink highlight line under pen tip */}
          <line
            x1="236"
            y1="154"
            x2="262"
            y2="154"
            stroke="#B54B0D"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="study-ink-draw"
          />
          {/* Clean delicate top-right corner page flutter (no opaque grey dome) */}
          <path
            d="M266 146c5-2 10-1 12 2l-10 3z"
            fill="#F7F1E1"
            stroke="var(--border-ink)"
            strokeWidth="1.35"
            strokeLinejoin="round"
            className="study-page-turn"
          />
        </g>

        {/* Connected Right Sleeve & Pivoting Forearm/Pencil Hand (anchored cleanly at shoulder) */}
        <g aria-hidden="true" className="study-pencil-write">
          <path
            d="M251 124c10 6 15 16 14 26l-15-2c0-7-3-13-8-17"
            fill="#242A30"
            stroke="var(--border-ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse
            cx="253"
            cy="149"
            rx="6.2"
            ry="4.6"
            fill="#D49666"
            stroke="var(--border-ink)"
            strokeWidth="1.8"
          />
          {/* Mustard wood pencil gripped neatly over notebook */}
          <g transform="translate(248 147) rotate(-36)">
            <rect
              x="-2.4"
              y="-15"
              width="4.8"
              height="16"
              rx="1"
              fill="#E09F24"
              stroke="var(--border-ink)"
              strokeWidth="1.4"
            />
            <polygon
              points="-2.4,1 2.4,1 0,6.5"
              fill="#F3D9B1"
              stroke="var(--border-ink)"
              strokeWidth="1.2"
            />
            <circle cx="0" cy="6" r="0.9" fill="#1D2228" />
          </g>
        </g>

        {/* Stacked Hardcover Books + Ribbon Bookmark (right) */}
        <g aria-hidden="true">
          <rect
            x="334"
            y="147"
            width="56"
            height="12"
            rx="2.5"
            fill="#2D5D46"
            stroke="var(--border-ink)"
            strokeWidth="1.9"
          />
          <line x1="342" y1="153" x2="380" y2="153" stroke="#A7F3D0" strokeWidth="1.4" />
          <rect
            x="339"
            y="136"
            width="48"
            height="11"
            rx="2.5"
            fill="#B54B0D"
            stroke="var(--border-ink)"
            strokeWidth="1.9"
          />
          <line x1="346" y1="141.5" x2="378" y2="141.5" stroke="#FDE68A" strokeWidth="1.35" />
          <rect
            x="345"
            y="126"
            width="40"
            height="10"
            rx="2.5"
            fill="#2F5E7D"
            stroke="var(--border-ink)"
            strokeWidth="1.9"
          />
          <path
            d="M356 136v10l3-2.5 3 2.5v-10z"
            fill="#E09F24"
            stroke="var(--border-ink)"
            strokeWidth="1.2"
            className="study-bookmark"
          />
        </g>

        {/* Steaming Ceramic Tea Mug (right of notebook) */}
        <g aria-hidden="true">
          <path
            d="M300 137c0-3 3-5 1.5-8"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="tea-steam-a"
          />
          <path
            d="M307 137c2-3 0-6 2-9"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="tea-steam-b"
          />
          <path
            d="M316 146h4a3.5 3.5 0 0 1 0 7h-4"
            fill="none"
            stroke="var(--border-ink)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M294 142h22v10a6 6 0 0 1-6 6h-10a6 6 0 0 1-6-6z"
            fill="#FFF9EF"
            stroke="var(--border-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <line
            x1="297"
            y1="145"
            x2="313"
            y2="145"
            stroke="#C26D27"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
});
