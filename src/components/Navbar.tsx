"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { useDeskTheme } from "@/components/ThemeProvider";

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useDeskTheme();
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) return;
    const elements = NAV_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const heights = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          heights.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRect.height : 0
          );
        }
        if (window.scrollY < 140) {
          setActiveId("");
          return;
        }
        let bestId = "";
        let bestH = 0;
        for (const s of NAV_SECTIONS) {
          const h = heights.get(s.id) ?? 0;
          if (h > bestH) {
            bestH = h;
            bestId = s.id;
          }
        }
        if (bestId) setActiveId(bestId);
      },
      { rootMargin: "-76px 0px -55% 0px", threshold: [0, 0.1, 0.35] }
    );

    const onScroll = () => {
      if (window.scrollY < 140) setActiveId("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    for (const el of elements) observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;
    const drawerEl = document.getElementById("mobile-nav-drawer");
    drawerEl?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[var(--border-soft)] bg-[var(--bg-paper)]/95 backdrop-blur-md"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8"
      >
        <Link
          href={isHome ? "#home" : "/"}
          onClick={() => handleNavClick("")}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-lg pr-2 text-[var(--ink-primary)]"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-ink)] bg-[var(--bg-surface)] font-mono-tech text-xs font-bold text-[var(--ink-primary)]">
            BG
          </span>
          <span className="font-display text-base font-bold whitespace-nowrap">
            {profileConfig.name}
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_SECTIONS.map((item) => {
            const isActive = isHome && activeId === item.id;
            const classes = `inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
              isActive
                ? "bg-[var(--bg-beige)] font-semibold text-[var(--ink-primary)]"
                : "text-[var(--ink-secondary)] hover:bg-[var(--bg-beige)]/70 hover:text-[var(--ink-primary)]"
            }`;
            return isHome ? (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={classes}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={classes}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "night" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="saas-btn-secondary inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--ink-secondary)]"
          >
            {theme === "night" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={profileConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-resume="nav"
            className="saas-btn-secondary inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold whitespace-nowrap"
          >
            <FileText
              className="h-4 w-4 text-[var(--accent-green)]"
              aria-hidden="true"
            />
            <span>Resume</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="saas-btn-secondary inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--border-soft)] bg-[var(--bg-surface)] px-4 py-3 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_SECTIONS.map((item) => {
              const drawerClasses =
                "inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] px-3 text-sm font-medium text-[var(--ink-primary)]";
              return isHome ? (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={drawerClasses}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={drawerClasses}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
