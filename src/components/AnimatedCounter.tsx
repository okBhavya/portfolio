"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  durationMs?: number;
  className?: string;
}

export function animateCount(
  target: number,
  durationMs = 380,
  onUpdate: (val: number) => void,
  scheduleFrame: (cb: FrameRequestCallback) => number = (cb) =>
    window.requestAnimationFrame(cb),
  cancelFrame: (id: number) => void = (id) => window.cancelAnimationFrame(id)
): () => void {
  let startTime: number | null = null;
  let frameId = 0;
  let cancelled = false;

  const step: FrameRequestCallback = (timestamp: number) => {
    if (cancelled) return;
    if (startTime === null) startTime = timestamp;

    const rawProgress =
      durationMs > 0 ? (timestamp - startTime) / durationMs : 1;
    const progress = Number.isFinite(rawProgress)
      ? Math.min(Math.max(rawProgress, 0), 1)
      : 1;
    const eased = 1 - Math.pow(1 - progress, 3);

    onUpdate(progress >= 1 ? target : target * eased);

    if (progress < 1) {
      frameId = scheduleFrame(step);
    }
  };

  frameId = scheduleFrame(step);

  return () => {
    cancelled = true;
    if (frameId) cancelFrame(frameId);
  };
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  durationMs = 380,
  className = "",
}: AnimatedCounterProps) {
  const prefersReduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [animatedValue, setAnimatedValue] = useState<number>(value);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    const node = ref.current;
    if (!node) return;

    let cancelAnimation: (() => void) | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();
        cancelAnimation = animateCount(value, durationMs, setAnimatedValue);
      },
      { threshold: 0.05, rootMargin: "120px 0px" }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimation?.();
    };
  }, [value, durationMs, prefersReduced]);

  const displayValue = prefersReduced ? value : animatedValue;

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString("en-IN");

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
