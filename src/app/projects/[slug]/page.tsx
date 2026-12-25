import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FileText,
  GitBranch,
  Mail,
} from "lucide-react";
import { profileConfig, SITE_URL } from "@/data/profile";
import { projects } from "@/data/projects";
import { ProjectMediaGallery } from "@/components/projects/ProjectMediaGallery";
import { SuAppCohortExplorer } from "@/components/projects/SuAppCohortExplorer";
import { CaseStudyReadTracker } from "@/components/projects/CaseStudyReadTracker";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug || p.id === slug);
  if (!project) return { title: "Case study not found" };

  const pageUrl = `${SITE_URL}/projects/${project.slug}`;
  const ogImageUrl = `/projects/${project.slug}/opengraph-image`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: `${project.title} | ${profileConfig.name}`,
      description: project.summary,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${profileConfig.name}`,
      description: project.summary,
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
  const idx = projects.findIndex((p) => p.slug === slug || p.id === slug);
  if (idx === -1) notFound();
  const project = projects[idx];
  const nextProject = projects[(idx + 1) % projects.length];
  const pageUrl = `${SITE_URL}/projects/${project.slug}`;
  const ogImageUrl = `/projects/${project.slug}/opengraph-image`;
  const primaryImage = project.media[0]?.src
    ? `${SITE_URL}${project.media[0].src}`
    : `${SITE_URL}${ogImageUrl}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        name: project.title,
        headline: project.title,
        description: project.summary,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        image: primaryImage,
        dateModified: "2026-12-25T00:00:00Z",
        ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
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
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_URL}/#work`,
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

  return (
    <div className="min-h-dvh bg-[var(--bg-paper)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <CaseStudyReadTracker slug={project.slug} />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <article className="px-4 py-10 sm:px-6 sm:py-16">
          {/* Header (single 680px reading column) */}
          <header className="mx-auto max-w-[680px]">
            <Link
              href="/#work"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-green)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to selected work</span>
            </Link>

            <p className="mt-4 font-mono-tech text-xs text-[var(--ink-muted)]">
              {project.role} · {project.timeline}
            </p>
            <h1 className="text-balance font-display mt-2 text-3xl leading-[1.12] font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              {project.title}
            </h1>

            {project.datasetNotice && (
              <p className="mt-4 border-l-2 border-[var(--accent-blue)] pl-4 text-sm leading-relaxed font-medium text-[var(--ink-primary)]">
                {project.datasetNotice}
              </p>
            )}

            <section className="mt-6">
              <h2 className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-green)] uppercase">
                Summary
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[var(--ink-primary)]">
                {project.summary}
              </p>
            </section>
          </header>

          {/* Reading Body */}
          <div className="mx-auto mt-10 max-w-[680px] space-y-9 border-t border-[var(--border-soft)] pt-8">
            {project.myRole && (
              <section>
                <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                  My role
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {project.myRole}
                </p>
              </section>
            )}

            <section>
              <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                The problem
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
                {project.problem}
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                What I learned
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
                {project.whatILearned}
              </p>
            </section>

            {project.hasCohortExplorer && <SuAppCohortExplorer />}
          </div>

          {/* Wider Real Screenshots / Charts Block */}
          {project.media.length > 0 && (
            <section className="mx-auto mt-10 max-w-4xl">
              <h2 className="mx-auto max-w-[680px] font-display text-xl font-bold text-[var(--ink-primary)]">
                What shipped
              </h2>
              <ProjectMediaGallery project={project} />
            </section>
          )}

          {/* Results & Next Step (single 680px column) */}
          <div className="mx-auto mt-10 max-w-[680px] space-y-9">
            <section>
              <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                Results
              </h2>
              <ul className="mt-3 space-y-4">
                {project.results.map((r) => (
                  <li
                    key={r.claim}
                    className="border-l-2 border-[var(--accent-green)] pl-4"
                  >
                    <p className="text-base font-semibold text-[var(--ink-primary)]">
                      {r.claim}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {r.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {project.nextStep && (
              <section>
                <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                  What I&apos;d do next
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {project.nextStep}
                </p>
              </section>
            )}

            {project.repoUrl && (
              <div>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="saas-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-semibold"
                >
                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                  <span>View repository on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            <nav
              aria-label="Case study footer navigation"
              className="flex flex-col gap-4 border-t border-[var(--border-soft)] pt-8 sm:flex-row sm:items-center sm:justify-between"
            >
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--accent-green)] hover:underline"
              >
                <span>Next case study: {nextProject.shortTitle}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="flex flex-wrap gap-3">
                <a
                  href={profileConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-resume="case-study"
                  className="saas-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-semibold"
                >
                  <FileText
                    className="h-4 w-4 text-[var(--accent-green)]"
                    aria-hidden="true"
                  />
                  <span>Resume</span>
                </a>
                <Link
                  href="/#contact"
                  className="saas-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-semibold"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact</span>
                </Link>
              </div>
            </nav>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
