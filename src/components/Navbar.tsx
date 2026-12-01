"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, X } from "lucide-react";

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "playground", label: "Playground" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const elements = NAV_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const intersectingHeights = new Map<string, number>();

    const onTopEdgeScroll = () => {
      if (window.scrollY < 100) {
        setActiveId("home");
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
          if (window.scrollY < 100) {
            setActiveId("home");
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
          rootMargin: "-84px 0px -60% 0px",
          threshold: [0, 0.02, 0.1, 0.25, 0.5, 0.8],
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
      className="sticky top-0 z-40 border-b-2 border-[var(--border-soft)] bg-[var(--bg-paper)]"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {isHome ? (
          <a
            href="#home"
            onClick={() => handleNavClick("home")}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl px-1 py-0.5 text-[var(--ink-primary)]"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-beige)] font-serif-display text-base font-bold shadow-[0_2px_0_var(--border-ink)] transition-transform group-hover:-rotate-3">
              BG
            </span>
            <span className="flex flex-col leading-tight whitespace-nowrap">
              <span className="font-serif-display text-base font-bold tracking-tight whitespace-nowrap">
                Bhavya Gupta
              </span>
              <span className="font-mono-tech text-[11px] whitespace-nowrap text-[var(--ink-muted)]">
                BITS Pilani &apos;27
              </span>
            </span>
          </a>
        ) : (
          <Link
            href="/#home"
            onClick={() => handleNavClick("home")}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl px-1 py-0.5 text-[var(--ink-primary)]"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-beige)] font-serif-display text-base font-bold shadow-[0_2px_0_var(--border-ink)] transition-transform group-hover:-rotate-3">
              BG
            </span>
            <span className="flex flex-col leading-tight whitespace-nowrap">
              <span className="font-serif-display text-base font-bold tracking-tight whitespace-nowrap">
                Bhavya Gupta
              </span>
              <span className="font-mono-tech text-[11px] whitespace-nowrap text-[var(--ink-muted)]">
                BITS Pilani &apos;27
              </span>
            </span>
          </Link>
        )}

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_SECTIONS.map((item) => {
            const isActive = isHome && activeId === item.id;
            const classes = `relative rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
              isActive
                ? "bg-[var(--bg-beige)] font-semibold text-[var(--ink-primary)]"
                : "text-[var(--ink-secondary)] hover:bg-[var(--bg-beige)]/60 hover:text-[var(--ink-primary)]"
            }`;
            const content = (
              <>
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 bottom-0.5 left-2.5 h-[2px] rounded-full bg-[var(--accent-orange)]"
                  />
                )}
              </>
            );
            return isHome ? (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={classes}
              >
                {content}
              </a>
            ) : (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={classes}
              >
                {content}
              </Link>
            );
          })}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Resume PDF"
            className="ink-button ml-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[var(--accent-green-fill)] px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-[#FFFDF9]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume PDF"
            className="ink-button inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl bg-[var(--accent-green-fill)] px-3 py-1.5 text-xs font-bold whitespace-nowrap text-[#FFFDF9]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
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
            className="ink-button inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--ink-primary)]"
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
          className="border-t-2 border-[var(--border-soft)] bg-[var(--bg-surface)] px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_SECTIONS.map((item) => {
              const isActive = isHome && activeId === item.id;
              const drawerClasses = `rounded-xl border-2 px-3 py-2.5 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-[var(--border-ink)] bg-[var(--accent-orange-soft)] text-[var(--ink-primary)]"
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
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="ink-button col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-green-fill)] px-4 py-2.5 text-sm font-bold text-[#FFFDF9]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>View Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
