"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, FileText, Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/SocialIcons";
import { buildMailtoHref, profileConfig } from "@/data/profile";

export const ContactSection = React.memo(function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const directEmailHref = buildMailtoHref(
    profileConfig.email,
    "Reaching out from bhavya.me"
  );
  const linkedin = profileConfig.socials.find((s) => s.id === "linkedin");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = directEmailHref;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
          >
            Need someone who talks to users, checks the data, and ships fixes?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            I graduate from BITS Pilani in 2027 and I&apos;m looking for Product, APM, Growth, GTM, and Founder&apos;s Office internships.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={directEmailHref}
            className="saas-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{profileConfig.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="saas-btn-secondary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
          >
            {copiedEmail ? (
              <>
                <Check
                  className="h-4 w-4 text-[var(--accent-green)]"
                  aria-hidden="true"
                />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy email</span>
              </>
            )}
          </button>

          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="saas-btn-secondary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <a
            href={profileConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="saas-btn-secondary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
          >
            <FileText
              className="h-4 w-4 text-[var(--accent-green)]"
              aria-hidden="true"
            />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
});
