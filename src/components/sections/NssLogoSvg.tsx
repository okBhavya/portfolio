"use client";

import React from "react";

export function NssLogoSvg({ className = "h-12 w-12" }: { className?: string }) {
  const spokes = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label="National Service Scheme (NSS) emblem"
      className={className}
    >
      {/* Outer white circular backplate for crisp Light & Dark theme contrast */}
      <circle cx="60" cy="60" r="57" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="3.5" />

      {/* Deep Navy Outer Ring representing the Cosmos */}
      <circle cx="60" cy="60" r="49" fill="#1E3A8A" />

      {/* 8 subtle outer gear scallops */}
      {spokes.map((deg) => (
        <circle
          key={`outer-${deg}`}
          cx="60"
          cy="8"
          r="4"
          fill="#1E3A8A"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}

      {/* Inner Vermilion Red Circle representing Youth Spirit */}
      <circle cx="60" cy="60" r="39" fill="#C82829" stroke="#FFFFFF" strokeWidth="2.5" />

      {/* 8-Spoked White Konark Sun Temple Wheel */}
      <circle cx="60" cy="60" r="30" fill="none" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="60" cy="60" r="8" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.5" />

      {spokes.map((deg) => (
        <g key={`spoke-${deg}`} transform={`rotate(${deg} 60 60)`}>
          <path d="M58 51 L60 28 L62 51 Z" fill="#FFFFFF" />
          <circle cx="60" cy="30" r="2.2" fill="#FFFFFF" />
          {/* Secondary ornate Konark rim petal between main spokes */}
          <path
            d="M60 32 L61.8 41 L60 44 L58.2 41 Z"
            fill="#FFFFFF"
            transform="rotate(22.5 60 60)"
          />
        </g>
      ))}

      {/* Bottom motto ribbon accent */}
      <text
        x="60"
        y="104"
        textAnchor="middle"
        fontSize="8"
        fontWeight="800"
        fontFamily="sans-serif"
        letterSpacing="1"
        fill="#FFFFFF"
      >
        NSS
      </text>
    </svg>
  );
}
