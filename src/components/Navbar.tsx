"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { useDeskTheme } from "@/components/ThemeProvider";

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: "case-studies", label: "Case Studies" },
  { id: "experience", label: "Experience" },
  { id: "playbook", label: "Playbook" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useDeskTheme();

  useEffect(() => {
    const elements = NAV_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const intersectingHeights = new Map<string, number>();

    const onTopEdgeScroll = () => {
      if (window.scrollY < 160) {
        setActiveId("");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId("contact");
      }
    };

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            intersectingHeights.set(
              entry.target.id,
              entry.isIntersecting ? entry.intersectionRect.height : 0
            );
          }
          if (window.scrollY < 160) {
            setActiveId("");
            return;
          }
          let bestId: string | null = null;
          let bestHeight = 0;
          for (const s of NAV_SECTIONS) {
            const h = intersectingHeights.get(s.id) ?? 0;
            if (h > 0 && h >= bestHeight) {
              bestHeight = h;
              bestId = s.id;
            }
          }
          if (bestId) setActiveId(bestId);
        },
        {
          rootMargin: "-84px 0px -55% 0px",
          threshold: [0, 0.05, 0.2, 0.5],
        }
      );

      for (const el of elements) {
        observer.observe(el);
      }
      window.addEventListener("scroll", onTopEdgeScroll, { passive: true });
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", onTopEdgeScroll);
      };
    }

    window.addEventListener("scroll", onTopEdgeScroll, { passive: true });
    return () => window.removeEventListener("scroll", onTopEdgeScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const drawerEl = document.getElementById("mobile-nav-drawer");
    const firstLink = drawerEl?.querySelector<HTMLElement>("a[href]");
    firstLink?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && headerRef.current) {
        const focusable = Array.from(
          headerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[var(--border-soft)] bg-[var(--bg-paper)]/90 backdrop-blur-md"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        {isHome ? (
          <a
            href="#home"
            onClick={() => handleNavClick("")}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg py-0.5 text-[var(--ink-primary)]"
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-ink)] bg-[var(--bg-surface)] font-mono-tech text-xs font-bold tracking-tight text-[var(--ink-primary)]">
              BG
            </span>
            <span className="font-display text-[15px] font-bold tracking-tight whitespace-nowrap">
              {profileConfig.name}
            </span>
          </a>
        ) : (
          <Link
            href="/#home"
            onClick={() => handleNavClick("")}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg py-0.5 text-[var(--ink-primary)]"
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-ink)] bg-[var(--bg-surface)] font-mono-tech text-xs font-bold tracking-tight text-[var(--ink-primary)]">
              BG
            </span>
            <span className="font-display text-[15px] font-bold tracking-tight whitespace-nowrap">
              {profileConfig.name}
            </span>
          </Link>
        )}

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_SECTIONS.map((item) => {
            const isActive = isHome && activeId === item.id;
            const classes = `relative rounded-lg px-3 py-1.5 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
              isActive
                ? "bg-[var(--bg-beige)] font-semibold text-[var(--ink-primary)]"
                : "text-[var(--ink-muted)] hover:bg-[var(--bg-beige)]/70 hover:text-[var(--ink-primary)]"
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
              theme === "night"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              theme === "night" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="saas-btn-secondary inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--ink-secondary)] lg:h-9 lg:w-9"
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
            aria-label="Open Bhavya Gupta Resume PDF"
            className="saas-btn-secondary inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap lg:min-h-[36px] lg:px-3.5 lg:text-[13px]"
          >
            <FileText
              className="h-3.5 w-3.5 text-[var(--accent-green)]"
              aria-hidden="true"
            />
            <span>Resume</span>
          </a>

          {isHome ? (
            <a
              href="#contact"
              onClick={() => handleNavClick("contact")}
              className="saas-btn-primary hidden min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap lg:inline-flex"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href="/#contact"
              className="saas-btn-primary hidden min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap lg:inline-flex"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="saas-btn-secondary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg lg:hidden"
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
          className="border-t border-[var(--border-soft)] bg-[var(--bg-surface)] px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_SECTIONS.map((item) => {
              const isActive = isHome && activeId === item.id;
              const drawerClasses = `rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "border-[var(--border-ink)] bg-[var(--bg-beige)] font-semibold text-[var(--ink-primary)]"
                  : "border-[var(--border-soft)] bg-[var(--bg-paper)] text-[var(--ink-secondary)]"
              }`;
              return isHome ? (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "location" : undefined}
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
            <a
              href={profileConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="saas-btn-secondary inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
            {isHome ? (
              <a
                href="#contact"
                onClick={() => handleNavClick("contact")}
                className="saas-btn-primary inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/#contact"
                onClick={() => handleNavClick("contact")}
                className="saas-btn-primary inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
