import React from "react";
import Link from "next/link";
import { Gamepad2 } from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./SocialIcons";
import { profileConfig } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const linkedinHref =
    profileConfig.socials.find((s) => s.id === "linkedin")?.href ?? "#contact";
  const githubHref =
    profileConfig.socials.find((s) => s.id === "github")?.href ?? "#contact";
  const instagramHref =
    profileConfig.socials.find((s) => s.id === "instagram")?.href ??
    "https://www.instagram.com/bhavya_g27/";

  return (
    <footer className="border-t border-[var(--border-soft)] bg-[var(--bg-paper)] pt-8 pb-20 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-bold text-[var(--ink-primary)]">
              {profileConfig.name}
            </p>
            <p className="mt-1 font-mono-tech text-xs leading-relaxed text-[var(--ink-muted)]">
              <span>{profileConfig.education.shortName}</span>
              <span className="hidden sm:inline" aria-hidden="true">
                {" "}
                ·{" "}
              </span>
              <span className="block sm:inline">
                {profileConfig.education.degree} ({profileConfig.education.period})
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              href="/play"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-green)]"
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>Play Tetris</span>
            </Link>

            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bhavya Gupta on LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-[transform,color] duration-150 hover:-translate-y-0.5 hover:text-[var(--accent-green)]"
            >
              <LinkedInIcon className="h-6 w-6" />
            </a>
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bhavya Gupta on GitHub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-[transform,color] duration-150 hover:-translate-y-0.5 hover:text-[var(--accent-green)]"
            >
              <GitHubIcon className="h-6 w-6" />
            </a>
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bhavya Gupta on Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-[transform,color] duration-150 hover:-translate-y-0.5 hover:text-[var(--accent-green)]"
            >
              <InstagramIcon className="h-6 w-6" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-4 pr-16 font-mono-tech text-xs text-[var(--ink-muted)]">
          <span>
            &copy; {currentYear} {profileConfig.name}.
          </span>

          <svg
            viewBox="0 0 112 68"
            role="img"
            aria-label="Cup of warm tea illustration"
            className="h-12 w-[82px] shrink-0 overflow-visible text-[var(--ink-primary)]"
          >
            <defs>
              <linearGradient id="chaiCupBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D67A3C" />
                <stop offset="60%" stopColor="#B54B0D" />
                <stop offset="100%" stopColor="#863408" />
              </linearGradient>
              <linearGradient id="chaiLiquid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D99B62" />
                <stop offset="100%" stopColor="#9A5B2C" />
              </linearGradient>
            </defs>
            <ellipse cx="53" cy="61" rx="35" ry="4.2" fill="currentColor" fillOpacity="0.08" />
            <path d="M38 22c-3.5-5 2.5-9.5-1-15" fill="none" stroke="var(--ink-muted)" strokeWidth="1.9" strokeLinecap="round" className="tea-steam-a" />
            <path d="M52 20c-4-5.5 3-11-1.2-16" fill="none" stroke="var(--accent-orange)" strokeWidth="2" strokeLinecap="round" className="tea-steam-b" />
            <path d="M66 22c-3-4.5 2.5-8.5-1-13.5" fill="none" stroke="var(--ink-muted)" strokeWidth="1.8" strokeLinecap="round" className="tea-steam-a" />
            <ellipse cx="53" cy="56" rx="34" ry="6.5" fill="var(--bg-beige)" stroke="currentColor" strokeWidth="2.1" />
            <ellipse cx="53" cy="55" rx="22" ry="3.2" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" />
            <g transform="rotate(-12 83 51)">
              <rect x="72" y="47" width="19" height="9.5" rx="2.6" fill="#E6B97A" stroke="currentColor" strokeWidth="1.7" />
              <circle cx="77.5" cy="51.8" r="0.8" fill="#8C5322" />
              <circle cx="81.5" cy="51.8" r="0.8" fill="#8C5322" />
              <circle cx="85.5" cy="51.8" r="0.8" fill="#8C5322" />
            </g>
            <path d="M74 30c9 0 14 4.5 14 11s-5 10.5-14 10.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M28 28h49v13.5c0 9-9 14.5-24.5 14.5S28 50.5 28 41.5z" fill="url(#chaiCupBody)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M34 34v6.5c0 4 3 7 8 9" fill="none" stroke="#FFF8EE" strokeOpacity="0.32" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="52.5" cy="28" rx="24.5" ry="6" fill="url(#chaiLiquid)" stroke="currentColor" strokeWidth="2.1" />
            <path d="M40 27.5c6-2 16-2.2 24 .2" fill="none" stroke="#FBEAD1" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx="49" cy="29" rx="2.1" ry="1.1" fill="#6E3B16" />
            <ellipse cx="56" cy="27.2" rx="1.3" ry="0.7" fill="#593314" />
            <path d="M38 29c-1.5 5-2.5 9.5-2 15.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="32" y="42" width="7.5" height="8.5" rx="1.5" fill="var(--bg-surface)" stroke="currentColor" strokeWidth="1.5" />
            <line x1="34.2" y1="46.2" x2="37.3" y2="46.2" stroke="var(--accent-green)" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </footer>
  );
}
