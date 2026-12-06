"use client";

import React from "react";
import { FileText, Mail } from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./SocialIcons";
import { buildGmailComposeHref, profileConfig } from "@/data/profile";

export const Footer = React.memo(function Footer() {
  const currentYear = new Date().getFullYear();
  const linkedinHref =
    profileConfig.socials.find((s) => s.id === "linkedin")?.href ?? "#contact";
  const instagramHref =
    profileConfig.socials.find((s) => s.id === "instagram")?.href ??
    "https://www.instagram.com/bhavya_g27/";
  const githubHref =
    profileConfig.socials.find((s) => s.id === "github")?.href ?? "#contact";

  return (
    <footer className="border-t border-[var(--border-soft)] bg-[var(--bg-surface)] pt-8 pb-16 sm:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
              {profileConfig.name}
            </p>
            <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">
              {profileConfig.education.shortName} ·{" "}
              {profileConfig.education.degree} ({profileConfig.education.period})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={profileConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume PDF"
              className="saas-btn-secondary inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold"
            >
              <FileText
                className="h-3.5 w-3.5 text-[var(--accent-green)]"
                aria-hidden="true"
              />
              <span>Resume</span>
            </a>
            <a
              href={buildGmailComposeHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email Bhavya Gupta"
              className="saas-btn-secondary inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bhavya Gupta on LinkedIn"
              className="saas-btn-secondary inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bhavya Gupta on Instagram"
              className="saas-btn-secondary inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bhavya Gupta on GitHub"
              className="saas-btn-secondary inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-4 pr-14 font-mono-tech text-[11px] text-[var(--ink-muted)] sm:pr-0">
          <span>
            &copy; {currentYear} {profileConfig.name}.
          </span>

          {/* Hand-drawn warm teacup illustration */}
          <svg
            viewBox="0 0 88 54"
            role="img"
            aria-label="Cup of warm tea illustration"
            className="h-11 w-[72px] shrink-0 overflow-visible text-[var(--border-ink)]"
          >
            <path
              d="M32 16c-3-4 2-8-1-12"
              fill="none"
              stroke="var(--ink-muted)"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="tea-steam-a"
            />
            <path
              d="M42 15c-3-5 2-9-1-13"
              fill="none"
              stroke="var(--accent-orange)"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="tea-steam-b"
            />
            <path
              d="M52 16c-2-4 2-7-1-11"
              fill="none"
              stroke="var(--ink-muted)"
              strokeWidth="1.7"
              strokeLinecap="round"
              className="tea-steam-a"
            />

            <ellipse
              cx="42"
              cy="46"
              rx="29"
              ry="5.5"
              fill="var(--bg-beige)"
              stroke="currentColor"
              strokeWidth="2.1"
            />
            <path
              d="M59 24c7 0 11 4 11 9.5c0 5-4 8.5-11 8.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M22 22h40v12c0 7.5-7.5 12-20 12S22 41.5 22 34z"
              fill="var(--accent-orange-fill)"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <ellipse
              cx="42"
              cy="22"
              rx="20"
              ry="4.8"
              fill="#C78A52"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M30 23c-1 4-2 8-2 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <rect
              x="25"
              y="34"
              width="6"
              height="6"
              rx="1.2"
              fill="var(--bg-surface)"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      </div>
    </footer>
  );
});
