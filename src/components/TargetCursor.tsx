"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface RippleBurst {
  id: number;
  x: number;
  y: number;
}

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], [role='tab'], [role='switch'], input, textarea, select, [data-cursor='interactive']";

function subscribeFinePointer(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getFinePointerSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

/**
 * Whole-site target crosshair reticle cursor for fine desktop pointers.
 * Brackets track smooth pointer coordinates, lock smoothly around compact
 * interactive controls on hover, and pulse a subtle ring on click.
 */
export function TargetCursor() {
  const prefersReduced = usePrefersReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );
  const enabled = finePointer && !prefersReduced;

  const reticleRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [locked, setLocked] = useState(false);
  const [ripples, setRipples] = useState<RippleBurst[]>([]);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -120;
    let mouseY = -120;
    let reticleX = -120;
    let reticleY = -120;
    let targetW = 26;
    let targetH = 26;
    let curW = 26;
    let curH = 26;
    let isPressed = false;
    let activeTarget: HTMLElement | null = null;
    let active = false;
    let rafId: number | null = null;
    let rippleCounter = 0;
    const timeouts = new Set<number>();

    const applyTransforms = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (reticleRef.current) {
        const pressScale = isPressed ? 0.86 : 1;
        reticleRef.current.style.width = `${curW.toFixed(1)}px`;
        reticleRef.current.style.height = `${curH.toFixed(1)}px`;
        reticleRef.current.style.transform = `translate3d(${reticleX}px, ${reticleY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
      }
    };

    const tick = () => {
      let desiredX = mouseX;
      let desiredY = mouseY;

      if (activeTarget && activeTarget.isConnected) {
        const rect = activeTarget.getBoundingClientRect();
        if (
          rect.width > 0 &&
          rect.height > 0 &&
          rect.width <= 340 &&
          rect.height <= 96
        ) {
          desiredX = rect.left + rect.width / 2;
          desiredY = rect.top + rect.height / 2;
          targetW = Math.max(30, rect.width + 10);
          targetH = Math.max(30, rect.height + 10);
        } else {
          targetW = 38;
          targetH = 38;
        }
      } else {
        targetW = 26;
        targetH = 26;
      }

      const ease = 0.25;
      reticleX += (desiredX - reticleX) * ease;
      reticleY += (desiredY - reticleY) * ease;
      curW += (targetW - curW) * ease;
      curH += (targetH - curH) * ease;
      applyTransforms();

      if (
        Math.abs(desiredX - reticleX) > 0.25 ||
        Math.abs(desiredY - reticleY) > 0.25 ||
        Math.abs(targetW - curW) > 0.25 ||
        Math.abs(targetH - curH) > 0.25
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!active) {
        active = true;
        reticleX = mouseX;
        reticleY = mouseY;
        setVisible(true);
      }

      const el = e.target as Element | null;
      const interactiveEl = el?.closest?.(INTERACTIVE_SELECTOR) as HTMLElement | null;
      activeTarget = interactiveEl;
      setLocked(Boolean(interactiveEl));
      applyTransforms();
      scheduleTick();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      isPressed = true;
      applyTransforms();
      scheduleTick();
      const id = ++rippleCounter;
      const x = e.clientX;
      const y = e.clientY;
      setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
      const timer = window.setTimeout(() => {
        timeouts.delete(timer);
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 520);
      timeouts.add(timer);
    };

    const onPointerUp = () => {
      isPressed = false;
      applyTransforms();
      scheduleTick();
    };

    const onPointerLeave = () => {
      active = false;
      isPressed = false;
      activeTarget = null;
      setVisible(false);
      setLocked(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      for (const timer of timeouts) window.clearTimeout(timer);
      timeouts.clear();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  const bracketTone = locked
    ? "border-[var(--accent-green)]"
    : "border-[var(--ink-primary)]/55";

  return (
    <div
      data-testid="target-cursor"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      {/* 4 L-Corner Targeting Reticle Brackets */}
      <div
        ref={reticleRef}
        className={`fixed top-0 left-0 will-change-transform transition-opacity duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: "26px",
          height: "26px",
          transform: "translate3d(-120px, -120px, 0) translate(-50%, -50%)",
        }}
      >
        <span
          className={`absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 transition-colors duration-150 ${bracketTone}`}
        />
        <span
          className={`absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 transition-colors duration-150 ${bracketTone}`}
        />
        <span
          className={`absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 transition-colors duration-150 ${bracketTone}`}
        />
        <span
          className={`absolute right-0 bottom-0 h-2 w-2 border-r-2 border-b-2 transition-colors duration-150 ${bracketTone}`}
        />
      </div>

      {/* Crisp Center Aiming Pip */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-1.5 w-1.5 rounded-full will-change-transform transition-[opacity,background-color] duration-100 ${
          visible ? "opacity-100" : "opacity-0"
        } ${locked ? "bg-[var(--accent-green)]" : "bg-[var(--ink-primary)]/75"}`}
        style={{
          transform: "translate3d(-120px, -120px, 0) translate(-50%, -50%)",
        }}
      />

      {/* Click Target Lock Ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="cursor-ripple fixed top-0 left-0 h-8 w-8 rounded-full border-2 border-[var(--accent-green)]"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
          }}
        />
      ))}
    </div>
  );
}
