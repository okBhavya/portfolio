"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Globe, Mail, Phone, Send } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/SocialIcons";
import {
  buildGmailComposeHref,
  profileConfig,
  type SocialLink,
} from "@/data/profile";
import { SectionReveal } from "@/components/SectionReveal";

function getSocialIcon(id: SocialLink["id"]) {
  if (id === "linkedin") return LinkedInIcon;
  if (id === "instagram") return InstagramIcon;
  if (id === "github") return GitHubIcon;
  return Mail;
}

export function sanitizeField(input: string, maxLength: number): string {
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function buildMailtoHref(
  email: string,
  subject: string,
  body: string
): string {
  const cleanSubject =
    sanitizeField(subject, 120) || "Reaching out from bhavya.me";
  const cleanBody = body
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, 1200);
  const params = new URLSearchParams({
    subject: cleanSubject,
    body: cleanBody,
  });
  return `mailto:${email}?${params.toString()}`;
}

export const ContactSection = React.memo(function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [topic, setTopic] = useState("Product / GTM Intern Role");
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const directGmailHref = buildGmailComposeHref(
    profileConfig.email,
    "Reaching out from bhavya.me",
    ""
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.open(directGmailHref, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Ignore clipboard restriction cleanly
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeField(senderName, 80);
    const cleanReplyEmail = sanitizeField(senderEmail, 120);
    const cleanMsg = message.trim();

    if (cleanMsg.length < 4) {
      setValidationError(
        "Write a short note (at least 4 characters) before sending."
      );
      return;
    }

    setValidationError(null);
    const fullSubject = cleanName ? `[${topic}] from ${cleanName}` : topic;
    const signatureLine = cleanReplyEmail
      ? `${cleanName || "Visitor"} (${cleanReplyEmail})`
      : cleanName || "Visitor via bhavya.me";
    const fullBody = `${cleanMsg}\n\n- ${signatureLine}`;

    const gmailHref = buildGmailComposeHref(
      profileConfig.email,
      fullSubject,
      fullBody
    );

    window.open(gmailHref, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="cv-deferred py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
              Get in touch
            </p>
            <h2
              id="contact-heading"
              className="text-balance font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-4xl"
            >
              Need someone who talks to users, checks the data, and ships fixes?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              I graduate in May 2027 from BITS Pilani and I&apos;m looking for Product Intern, GTM Intern, Growth, or Forward Deployed roles.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-9 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Direct Channels & 1-Click Copy */}
          <SectionReveal delay={0.04} className="flex flex-col lg:col-span-6">
            <div className="flex h-full flex-col justify-between gap-4">
              {/* Direct Email Copy Bar */}
              <div className="saas-card flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="font-mono-tech text-[11px] font-bold text-[var(--ink-muted)] uppercase">
                    Email
                  </p>
                  <p className="mt-1 break-all font-mono-tech text-xs font-semibold text-[var(--ink-primary)] sm:break-normal sm:text-[13px]">
                    {profileConfig.email}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="saas-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[var(--accent-green)]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                  <a
                    href={directGmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="saas-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email me</span>
                  </a>
                </div>
              </div>

              {/* Phone & Domain Row */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="saas-card flex flex-col justify-between rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] text-[var(--ink-primary)]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-semibold text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    >
                      {copiedPhone ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent-green)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedPhone ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-bold text-[var(--ink-primary)]">
                      Phone
                    </p>
                    <a
                      href={`tel:${profileConfig.phone}`}
                      className="mt-0.5 block font-mono-tech text-xs font-semibold text-[var(--accent-green)] hover:underline"
                    >
                      {profileConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="saas-card flex flex-col justify-between rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] text-[var(--ink-primary)]">
                      <Globe className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      BITS Pilani &apos;27
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-bold text-[var(--ink-primary)]">
                      Website
                    </p>
                    <p className="mt-0.5 font-mono-tech text-xs font-semibold text-[var(--accent-blue)]">
                      bhavya.me
                    </p>
                  </div>
                </div>
              </div>

              {/* LinkedIn + Instagram + GitHub Social Grid */}
              <div className="grid flex-1 gap-4 sm:grid-cols-2">
                {profileConfig.socials
                  .filter((s) => s.id !== "email")
                  .map((social) => {
                    const Icon = getSocialIcon(social.id);
                    const spanFull = social.id === "linkedin";
                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`saas-card saas-card-interactive flex flex-col justify-between rounded-2xl p-5 ${
                          spanFull ? "sm:col-span-2" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] text-[var(--ink-primary)]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <ExternalLink
                            className="h-3.5 w-3.5 text-[var(--ink-muted)]"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="mt-4 min-w-0">
                          <p className="text-base font-bold text-[var(--ink-primary)]">
                            {social.label}
                          </p>
                          <p className="mt-0.5 break-words font-mono-tech text-[11.5px] font-semibold text-[var(--accent-green)] [overflow-wrap:anywhere]">
                            {social.handle}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {social.description}
                          </p>
                        </div>
                      </a>
                    );
                  })}
              </div>
            </div>
          </SectionReveal>

          {/* Right: Quick Note Composer */}
          <SectionReveal delay={0.08} className="flex flex-col lg:col-span-6">
            <form
              onSubmit={handleComposeSubmit}
              noValidate
              className="saas-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-soft)] pb-3.5">
                  <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                    Send a Quick Note
                  </h3>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    Opens pre-filled Gmail draft
                  </span>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        maxLength={80}
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Alex from..."
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3.5 py-2 text-sm text-[var(--ink-primary)] transition-colors focus:border-[var(--accent-green)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        Reply Email (optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        maxLength={120}
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3.5 py-2 text-sm text-[var(--ink-primary)] transition-colors focus:border-[var(--accent-green)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3.5 py-2 text-sm text-[var(--ink-primary)] transition-colors focus:border-[var(--accent-green)] focus:outline-none"
                    >
                      <option>Product / GTM Intern Role</option>
                      <option>Growth Analytics / Forward Deployed Role</option>
                      <option>Product Strategy &amp; User Research</option>
                      <option>Just saying hello</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      maxLength={1200}
                      value={message}
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        setMessage(nextVal);
                        if (validationError && nextVal.trim().length >= 4) {
                          setValidationError(null);
                        }
                      }}
                      placeholder="Share the role, growth challenge, or idea you're working on..."
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3.5 py-2 text-sm text-[var(--ink-primary)] transition-colors focus:border-[var(--accent-green)] focus:outline-none"
                    />
                  </div>

                  {validationError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[var(--accent-orange)] bg-[var(--accent-orange-soft)] px-3 py-2 text-xs font-semibold text-[var(--accent-orange)]"
                    >
                      {validationError}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="saas-btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
});
