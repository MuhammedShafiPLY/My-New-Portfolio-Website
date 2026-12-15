"use client";

import React from "react";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
import type { ProjectItem } from "@/data/portfolioData";
import {
  getProjectCaseStudyDetails,
  getSpecialistServiceLinksForProject,
} from "@/lib/caseStudyHelpers";
import { trackEvent } from "@/lib/analytics";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  MaskedLines,
  RevealFade,
  ScrollHairline,
} from "@/components/ui/MaskedReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

interface CaseStudyClientProps {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function CaseStudyClient({
  project,
  nextProject,
}: CaseStudyClientProps) {
  const details = getProjectCaseStudyDetails(project);
  const specialistServices = getSpecialistServiceLinksForProject(project);

  return (
    <article className="mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
      {/* Breadcrumb & Back Link */}
      <RevealFade y={10}>
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs text-[#2D3748]/80"
        >
          <TransitionLink href="/" className="hover:text-[#7A00B8]">
            Home
          </TransitionLink>
          <span className="text-[#AE00FF]" aria-hidden="true">/</span>
          <TransitionLink href="/work" className="hover:text-[#7A00B8]">
            Work
          </TransitionLink>
          <span className="text-[#AE00FF]" aria-hidden="true">/</span>
          <span className="truncate font-medium text-[#7A00B8]">
            {project.title}
          </span>
        </nav>

        <TransitionLink
          href="/work"
          className="inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-4 py-2 font-mono text-xs text-[#7A00B8] transition-all duration-200 hover:border-[#AE00FF]/45 hover:bg-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to All Projects</span>
        </TransitionLink>
      </RevealFade>

      {/* Case Study Hero Header */}
      <header className="mt-10">
        <RevealFade y={12}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-medium text-[#7A00B8]">
              PROJECT {project.index}
            </span>
            <span className="h-px w-6 bg-[#AE00FF]/45" />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
              {project.category}
            </span>
            <span className="text-[#EAE2F0]">•</span>
            <span className="font-mono text-xs text-[#2D3748]/80">
              {project.year}
            </span>
          </div>
        </RevealFade>

        <MaskedLines
          as="h1"
          immediate
          className="max-w-3xl"
          lines={[project.title]}
          lineClassName="font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl lg:text-[3.5rem]"
        />

        <RevealFade delay={0.14} y={16}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2D3748] sm:text-lg">
            {project.summary}
          </p>
        </RevealFade>
      </header>

      {/* Project Metadata Bar */}
      <RevealFade delay={0.2} y={16}>
        <div className="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC] p-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
              Role
            </span>
            <p className="mt-1.5 text-sm font-medium text-[#0A0A0A]">
              {project.role}
            </p>
          </div>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
              Client &amp; Industry
            </span>
            <p className="mt-1.5 text-sm font-medium text-[#0A0A0A]">
              {project.client} · {project.year}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#2D3748]/80">
              {details.industryLabel}
            </p>
          </div>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
              Tech Stack
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#EAE2F0] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#2D3748]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-start lg:items-center lg:justify-end">
            {project.liveUrl ? (
              <MagneticButton
                href={project.liveUrl}
                external
                variant="primary"
                size="md"
                onClick={() => {
                  let host = "external";
                  try {
                    host = project.liveUrl
                      ? new URL(project.liveUrl).hostname
                      : "external";
                  } catch {
                    host = "external";
                  }
                  trackEvent("external_project_click", {
                    project_slug: project.slug,
                    destination_host: host,
                  });
                }}
              >
                <span>Visit Live Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            ) : (
              <span className="rounded-full border border-[#EAE2F0] bg-white px-4 py-2 font-mono text-xs text-[#7A00B8]">
                {project.year} Archive
              </span>
            )}
          </div>
        </div>
      </RevealFade>

      {/* Full-Width Hero Image Placeholder */}
      <RevealFade delay={0.24} y={20}>
        <div className="group mt-10">
          <ImagePlaceholder
            imageUrl={project.imageUrl}
            alt={`${project.title} — ${project.category} website developed by Muhammed Shafi`}
            label={project.imagePlaceholder.label}
            dimensions={project.imagePlaceholder.dimensions}
            aspectClassName="aspect-[16/10]"
            sizes="(max-width: 1200px) 94vw, 1152px"
            priority
            badgeText={`HERO PLATE · ${project.index}`}
          />
        </div>
      </RevealFade>

      {/* Metrics Strip */}
      <RevealFade y={18}>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.caseStudy.metrics.map((metric) => (
            <SpotlightCard key={metric.label} enableTilt={false}>
              <div className="p-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                  {metric.label}
                </span>
                <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-4xl">
                  {metric.value}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </RevealFade>

      <ScrollHairline className="my-16" />

      {/* Overview + Challenge vs. Solution */}
      <section className="space-y-12">
        <RevealFade>
          <div className="max-w-3xl">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
              01 / Context &amp; Overview
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#2D3748] sm:text-xl">
              {project.caseStudy.overview}
            </p>
          </div>
        </RevealFade>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <RevealFade delay={0.05}>
            <SpotlightCard className="h-full" enableTilt={false}>
              <div className="p-7 sm:p-8">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#AE00FF]" />
                  Business Requirements &amp; Challenge
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A]">
                  Friction to resolve
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#2D3748]">
                  {project.caseStudy.challenge}
                </p>
              </div>
            </SpotlightCard>
          </RevealFade>

          <RevealFade delay={0.12}>
            <SpotlightCard variant="dark" className="h-full" enableTilt={false}>
              <div className="p-7 sm:p-8">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#D966FF]">
                  <Sparkles className="h-3.5 w-3.5 text-[#AE00FF]" />
                  Proposed Solution &amp; Outcome
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.03em] text-white">
                  Architectural execution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#B8B2C8]">
                  {project.caseStudy.solution}
                </p>
              </div>
            </SpotlightCard>
          </RevealFade>
        </div>
      </section>

      {/* Implemented Features & Development Process */}
      <section className="mt-16 sm:mt-20">
        <RevealFade>
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
            02 / Implemented Capabilities &amp; Process
          </h2>
        </RevealFade>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <RevealFade delay={0.04}>
            <div className="h-full rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC] p-6 sm:p-7">
              <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#0A0A0A]">
                Features Implemented
              </h3>
              <ul className="mt-4 space-y-3">
                {details.featuresImplemented.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2D3748]"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#AE00FF] text-white">
                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealFade>

          <RevealFade delay={0.08}>
            <div className="h-full rounded-2xl border border-[#EAE2F0] bg-white p-6 sm:p-7">
              <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#0A0A0A]">
                Development Process
              </h3>
              <ol className="mt-4 space-y-3">
                {details.developmentProcess.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#2D3748]"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#AE00FF]/40 bg-[#FAF7FC] font-mono text-[11px] font-medium text-[#7A00B8]">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </RevealFade>
        </div>
      </section>

      {/* Gallery Placeholder Grid */}
      <section className="mt-16 sm:mt-20">
        <RevealFade>
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
            03 / Visual Plates &amp; System Details
          </h2>
        </RevealFade>

        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
          {project.caseStudy.gallery.map((item, idx) => (
            <RevealFade key={item.id} delay={idx * 0.1}>
              <div className="group space-y-3">
                <ImagePlaceholder
                  imageUrl={item.imageUrl}
                  alt={item.caption}
                  label={item.label}
                  dimensions={item.dimensions}
                  aspectClassName="aspect-[16/10]"
                  sizes="(max-width: 768px) 94vw, 560px"
                  badgeText={`PLATE 0${idx + 1}`}
                />
                <p className="font-mono text-xs text-[#2D3748]/85">
                  {item.caption}
                </p>
              </div>
            </RevealFade>
          ))}
        </div>
      </section>

      {/* Related Services + Inquiry CTA */}
      <section className="mt-16 sm:mt-20">
        <RevealFade>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
              04 / Related Services &amp; Consultation
            </h2>
            <TransitionLink
              href="/services"
              className="font-mono text-xs text-[#7A00B8] hover:text-[#AE00FF]"
            >
              Explore All Services →
            </TransitionLink>
          </div>
        </RevealFade>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
            Dedicated Service Guides:
          </span>
          {specialistServices.map((srv) => (
            <TransitionLink
              key={srv.slug}
              href={`/services/${srv.slug}`}
              onClick={() =>
                trackEvent("service_enquiry", {
                  service_id: srv.slug,
                  location: `case_study_${project.slug}`,
                })
              }
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-4 py-2 font-mono text-xs text-[#7A00B8] transition-colors hover:border-[#AE00FF] hover:bg-white"
            >
              <span>{srv.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TransitionLink>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {details.relatedServices.map((service) => (
            <SpotlightCard key={service.id} enableTilt={false}>
              <TransitionLink
                href={`/services#${service.id}`}
                onClick={() =>
                  trackEvent("service_enquiry", {
                    service_id: service.id,
                    location: "case_study_related",
                  })
                }
                className="flex h-full flex-col justify-between p-5"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                    {service.timeline}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#0A0A0A] group-hover:text-[#7A00B8]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#2D3748]">
                    {service.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-[#7A00B8]">
                  <span>View Service Scope</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </TransitionLink>
            </SpotlightCard>
          ))}
        </div>

        <RevealFade delay={0.08}>
          <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#0A0A0A] sm:text-2xl">
                Planning a similar {project.category.toLowerCase()} build?
              </h3>
              <p className="mt-1.5 text-sm text-[#2D3748]">
                Work directly with Muhammed Shafi from Pattambi, Kerala — serving clients across Kerala, India, and worldwide.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <MagneticButton
                href="/contact"
                size="md"
                onClick={() =>
                  trackEvent("consultation_click", {
                    cta_label: "case_study_discuss_project",
                    location: project.slug,
                  })
                }
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </RevealFade>
      </section>

      <ScrollHairline className="my-20" />

      {/* Dark Contrast Next Project Banner */}
      <RevealFade>
        <SpotlightCard variant="dark">
          <TransitionLink
            href={`/work/${nextProject.slug}`}
            onClick={() =>
              trackEvent("portfolio_click", {
                project_slug: nextProject.slug,
                project_category: nextProject.category,
                location: "case_study_next",
              })
            }
            className="flex flex-col justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-12"
          >
            <div className="min-w-0">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D966FF]">
                Next Case Study · Project {nextProject.index}
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.04em] text-white transition-colors group-hover:text-[#E5B8FF] sm:text-4xl">
                {nextProject.title}
              </h2>
              <p className="mt-2 max-w-lg text-sm text-[#B8B2C8] sm:text-base">
                {nextProject.summary}
              </p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 group-hover:scale-105 group-hover:border-[#AE00FF] group-hover:bg-[#AE00FF] group-hover:shadow-[0_0_28px_rgba(174,0,255,0.65)]">
              <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </TransitionLink>
        </SpotlightCard>
      </RevealFade>
    </article>
  );
}
