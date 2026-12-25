import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileText,
  FlaskConical,
  GitBranch,
  Layers,
  Mail,
} from "lucide-react";
import { profileConfig, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";
import { ProjectMediaGallery } from "@/components/projects/ProjectMediaGallery";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug || p.id === slug);
  if (!project) {
    return {
      title: "Case study not found",
    };
  }

  const pageUrl = `${SITE_URL}/projects/${project.slug}`;
  const ogImageUrl = `/projects/${project.slug}/opengraph-image`;
  return {
    title: project.title,
    description: project.tagline,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: `${project.title} | ${profileConfig.name}`,
      description: project.tagline,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${project.title} case study overview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${profileConfig.name}`,
      description: project.tagline,
      images: [ogImageUrl],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projects.findIndex(
    (p) => p.slug === slug || p.id === slug
  );
  if (projectIndex === -1) notFound();
  const project = projects[projectIndex];
  const prevProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  const metaItems = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Focus", value: project.tags.join(" · ") },
    { label: "Context", value: project.context },
  ];

  const pageUrl = `${SITE_URL}/projects/${project.slug}`;
  const ogImageUrl = `/projects/${project.slug}/opengraph-image`;
  const primaryImage = project.media[0]?.src
    ? `${SITE_URL}${project.media[0].src}`
    : `${SITE_URL}${ogImageUrl}`;

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        name: project.title,
        headline: project.title,
        description: project.tagline,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        image: primaryImage,
        dateModified: "2026-12-14T00:00:00Z",
        ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
        keywords: project.tags.join(", "),
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: {
          "@id": `${SITE_URL}/#person`,
          "@type": "Person",
          name: profileConfig.name,
          url: SITE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Case Studies",
            item: `${SITE_URL}/#case-studies`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.shortTitle,
            item: pageUrl,
          },
        ],
      },
    ],
  };
  const creativeWorkString = JSON.stringify(creativeWorkJsonLd).replace(
    /</g,
    "\\u003c"
  );

  return (
    <div className="min-h-dvh bg-[var(--bg-paper)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: creativeWorkString }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#case-studies"
              className="saas-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Case Studies</span>
            </Link>

            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
              {profileConfig.name} · Case study
            </span>
          </div>

          <div className="saas-card mt-6 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-beige)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-balance font-display mt-3 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
              {project.tagline}
            </p>

            {/* Metadata Row */}
            <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:grid-cols-2 lg:grid-cols-4">
              {metaItems.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono-tech text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-xs font-semibold leading-snug text-[var(--ink-primary)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Metrics Strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-3.5"
                >
                  <p className="font-mono-tech text-lg font-bold text-[var(--ink-primary)]">
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--accent-green)]">
                    {m.label}
                  </p>
                  {m.context && (
                    <p className="mt-1 text-[11px] leading-snug text-[var(--ink-muted)]">
                      {m.context}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6">
              <ProjectMediaGallery project={project} />
            </div>

            {/* 4-Stage GTM Breakdown */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <section className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <h2 className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                  01 · Context &amp; Problem
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {project.contextProblem}
                </p>
              </section>
              <section className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <h2 className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-blue)] uppercase">
                  02 · What I Found
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {project.insightDiscovery}
                </p>
              </section>
              <section className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <h2 className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
                  03 · What I Built &amp; Ran
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {project.gtmExecution}
                </p>
              </section>
              <section className="rounded-xl border border-[var(--border-soft)] bg-[var(--accent-green-soft)]/50 p-4 sm:p-5">
                <h2 className="font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-green)] uppercase">
                  04 · Results
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {project.outcomeSummary}
                </p>
              </section>
            </div>

            <section className="mt-7 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-5">
              <div className="flex items-center gap-2">
                <Layers
                  className="h-4 w-4 text-[var(--accent-green)]"
                  aria-hidden="true"
                />
                <h2 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                  Step by Step
                </h2>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {project.executionPipeline.map((node, idx) => (
                  <div
                    key={node.step}
                    className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-bold text-[var(--accent-green)]">
                        {node.step}
                      </span>
                      {idx < project.executionPipeline.length - 1 && (
                        <ArrowRight
                          className="hidden h-3.5 w-3.5 text-[var(--ink-muted)] lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
                      {node.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {project.highlights.length > 0 && (
              <section className="mt-6">
                <h2 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                  Takeaways
                </h2>
                <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink-primary)]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-green)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <section className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <h2 className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-green)] uppercase">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>How it was checked</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {project.methodologyNotes}
                </p>
              </section>
              <section className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <h2 className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-blue)] uppercase">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>What&apos;s next</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {project.nextSteps}
                </p>
              </section>
            </div>

            {project.repoUrl && (
              <div className="mt-6 flex justify-end border-t border-[var(--border-soft)] pt-5">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="saas-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>See code on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <nav
            aria-label="More case studies"
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="saas-card saas-card-interactive group flex flex-col justify-between rounded-2xl p-4 sm:p-5"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Previous case study</span>
              </span>
              <span className="font-display mt-2 text-lg font-bold text-[var(--ink-primary)]">
                {prevProject.shortTitle}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="saas-card saas-card-interactive group flex flex-col justify-between rounded-2xl p-4 text-left sm:p-5 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase sm:justify-end">
                <span>Next case study</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="font-display mt-2 text-lg font-bold text-[var(--ink-primary)]">
                {nextProject.shortTitle}
              </span>
            </Link>
          </nav>

          <div className="saas-card mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
                Questions about {project.shortTitle}?
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Happy to walk through the user notes, funnel data, or trade-offs over email or a quick call.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={profileConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="saas-btn-secondary inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
              <Link
                href="/#contact"
                className="saas-btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get in touch</span>
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
