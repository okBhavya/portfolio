import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  FlaskConical,
  GitBranch,
  Info,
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
      title: "Project Not Found",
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
          alt: `${project.title} — case study overview`,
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
    { label: "Stack", value: project.technologies.slice(0, 4).join(" · ") },
    { label: "Context", value: project.context },
  ];

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.title,
    description: project.tagline,
    url: `${SITE_URL}/projects/${project.slug}`,
    codeRepository: project.repoUrl,
    keywords: project.technologies.join(", "),
    author: {
      "@type": "Person",
      name: profileConfig.name,
      url: SITE_URL,
    },
  };
  const creativeWorkString = JSON.stringify(creativeWorkJsonLd).replace(
    /</g,
    "\\u003c"
  );

  return (
    <div className="min-h-dvh border-x-0 border-[var(--border-ink)] bg-[var(--bg-paper)] sm:mx-auto sm:border-x-4 xl:max-w-[1480px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: creativeWorkString }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#projects"
              className="ink-button inline-flex items-center gap-2 rounded-xl bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Portfolio Projects</span>
            </Link>

            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
              {profileConfig.name} · Case Study
            </span>
          </div>

          <div className="ink-card mt-6 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-lg border border-[var(--border-ink)] bg-[var(--accent-orange-soft)] px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-[var(--accent-orange)]"
                >
                  {cat}
                </span>
              ))}
              {!project.featured && (
                <span className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-beige)] px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[var(--ink-secondary)]">
                  Field Note / Experiment
                </span>
              )}
            </div>

            <h1 className="text-balance mt-3 font-serif-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
              {project.tagline}
            </p>

            {/* Case-Study Metadata Row */}
            <dl className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:grid-cols-2 lg:grid-cols-4">
              {metaItems.map((item) => {
                const isTodo = item.value.includes("TODO:");
                return (
                  <div key={item.label}>
                    <dt className="font-mono-tech text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                      {item.label}
                    </dt>
                    <dd
                      className={`mt-1 text-xs font-semibold leading-snug ${
                        isTodo
                          ? "text-[var(--accent-orange)]"
                          : "text-[var(--ink-primary)]"
                      }`}
                    >
                      {item.value}
                    </dd>
                  </div>
                );
              })}
            </dl>

            {/* Plain-English Summary */}
            <section className="mt-5 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-beige)]/65 p-4 sm:p-5">
              <h2 className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-blue)] uppercase">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>In plain English</span>
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                {project.plainEnglish}
              </p>
            </section>

            {project.statusNote && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--accent-mustard-soft)] p-3.5 text-xs font-medium text-[var(--ink-primary)] sm:text-sm">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-orange)]"
                  aria-hidden="true"
                />
                <span>{project.statusNote}</span>
              </div>
            )}

            {project.metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-paper)] p-3.5"
                  >
                    <p className="font-mono-tech text-lg font-extrabold text-[var(--ink-primary)]">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-[var(--accent-green)]">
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
            )}

            <div className="mt-6">
              <ProjectMediaGallery project={project} />
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <section className="rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <h2 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-orange)] uppercase">
                  The Problem
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {project.problem}
                </p>
              </section>
              <section className="rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <h2 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-green)] uppercase">
                  What I Built
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {project.whatIBuilt}
                </p>
              </section>
            </div>

            <section className="mt-7 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-beige)]/45 p-5">
              <div className="flex items-center gap-2">
                <Layers
                  className="h-4 w-4 text-[var(--accent-blue)]"
                  aria-hidden="true"
                />
                <h2 className="font-mono-tech text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                  Technical Architecture
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.architectureSummary}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {project.architecturePipeline.map((node, idx) => (
                  <div
                    key={node.step}
                    className="relative rounded-xl border-2 border-[var(--border-soft)] bg-[var(--bg-surface)] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-extrabold text-[var(--accent-orange)]">
                        {node.step}
                      </span>
                      {idx < project.architecturePipeline.length - 1 && (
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
                  Evaluation &amp; Key Takeaways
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

            {/* Evaluation Protocol + Limitations & Next Steps */}
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <section className="rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <h2 className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-green)] uppercase">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Evaluation protocol</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {project.evaluationProtocol}
                </p>
              </section>
              <section className="rounded-2xl border-2 border-[var(--border-soft)] bg-[var(--bg-paper)] p-4 sm:p-5">
                <h2 className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-orange)] uppercase">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Limitations &amp; next steps</span>
                </h2>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    project.limitationsAndNextSteps.includes("TODO:")
                      ? "text-[var(--ink-primary)]"
                      : "text-[var(--ink-primary)]"
                  }`}
                >
                  {project.limitationsAndNextSteps}
                </p>
              </section>
            </div>

            <div className="mt-7 flex flex-col gap-4 border-t-2 border-[var(--border-soft)] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-paper)] px-2.5 py-1 font-mono-tech text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ink-button inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-green-fill)] px-4 py-2 text-xs font-bold text-[#FFFDF9]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-button inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-orange-fill)] px-4 py-2 text-xs font-bold text-[#FFFDF9]"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect GitHub Repo</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Previous / Next Case Study + Contact CTA */}
          <nav
            aria-label="More case studies"
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="ink-card ink-card-interactive group flex flex-col justify-between rounded-2xl p-4 sm:p-5"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Previous project</span>
              </span>
              <span className="mt-2 font-serif-display text-lg font-bold text-[var(--ink-primary)]">
                {prevProject.shortTitle}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="ink-card ink-card-interactive group flex flex-col justify-between rounded-2xl p-4 text-left sm:p-5 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase sm:justify-end">
                <span>Next project</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-2 font-serif-display text-lg font-bold text-[var(--ink-primary)]">
                {nextProject.shortTitle}
              </span>
            </Link>
          </nav>

          <div className="ink-card mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[var(--bg-beige)]/55 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif-display text-xl font-bold text-[var(--ink-primary)]">
                Want to walk through {project.shortTitle}?
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Happy to discuss methodology, ablations, or engineering trade-offs over a quick call or email.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="ink-button inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-green-fill)] px-4 py-2 text-xs font-bold text-[#FFFDF9]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
              <Link
                href="/#contact"
                className="ink-button inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-orange-fill)] px-4 py-2 text-xs font-bold text-[#FFFDF9]"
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
