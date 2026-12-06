"use client";

import React from "react";
import { FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { buildGmailComposeHref, profileConfig } from "@/data/profile";

export const Footer = React.memo(function Footer() {
  const currentYear = new Date().getFullYear();
  const linkedinHref =
    profileConfig.socials.find((s) => s.id === "linkedin")?.href ?? "#contact";
  const githubHref =
    profileConfig.socials.find((s) => s.id === "github")?.href ?? "#contact";

  return (
    <footer className="border-t border-[var(--border-soft)] bg-[var(--bg-surface)] pt-8 pb-16 sm:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
              {profileConfig.name} · bhavya.me
            </p>
            <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">
              {profileConfig.education.shortName} · {profileConfig.education.degree} ({profileConfig.education.period})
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
              <FileText className="h-3.5 w-3.5 text-[var(--accent-green)]" aria-hidden="true" />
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

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-4 font-mono-tech text-[11px] text-[var(--ink-muted)]">
          <span>
            &copy; {currentYear} {profileConfig.name} · {profileConfig.phone}
          </span>
          <span>{profileConfig.email}</span>
        </div>
      </div>
    </footer>
  );
});
