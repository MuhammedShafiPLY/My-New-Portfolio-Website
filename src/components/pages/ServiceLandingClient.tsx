"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  portfolioData,
  type BlogPostItem,
  type ProjectItem,
  type ResumeProjectHighlight,
} from "@/data/portfolioData";
import type { ServiceLandingPageData } from "@/data/serviceLandingPages";
import { locationLandingPages } from "@/data/locationLandingPages";
import { trackEvent } from "@/lib/analytics";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  MaskedLines,
  RevealFade,
  ScrollHairline,
  SectionHeader,
} from "@/components/ui/MaskedReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectCard } from "@/components/ui/ProjectCard";

const DarkMotionBackdrop = dynamic(() =>
  import("@/components/ui/MotionGraphics").then((mod) => mod.DarkMotionBackdrop)
);

interface ServiceLandingClientProps {
  landing: ServiceLandingPageData;
  featuredProjects: ProjectItem[];
  resumeSystems: ResumeProjectHighlight[];
  relatedServices: ServiceLandingPageData[];
  relatedBlogs: BlogPostItem[];
}

export function ServiceLandingClient({
  landing,
  featuredProjects,
  resumeSystems,
  relatedServices,
  relatedBlogs,
}: ServiceLandingClientProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    landing.faqs[0]?.id ?? null
  );

  const whatsappDigits = portfolioData.personal.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    landing.whatsappPrefill
  )}`;
  const contactHref = `/contact?service=${encodeURIComponent(
    landing.contactServiceOption
  )}`;

  const scrollToProjects = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const el = document.getElementById("service-projects");
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative overflow-x-clip">
      {/* =====================================================================
          1. HERO SECTION WITH UNIQUE H1 & SERVICE CONVERSION ACTIONS
      ===================================================================== */}
      <section className="relative border-b border-[#EAE2F0] pb-14 pt-28 sm:pb-16 sm:pt-36">
        <div
          aria-hidden="true"
          className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_55%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-10 h-[340px] w-[340px] -translate-x-1/2 rounded-full blur-3xl sm:h-[460px] sm:w-[460px] ${
            prefersReducedMotion ? "opacity-50" : "animate-hero-orb"
          }`}
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(174, 0, 255, 0.18) 0%, rgba(122, 0, 184, 0.07) 48%, transparent 72%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-[#2D3748]/80"
          >
            <TransitionLink
              href="/"
              className="inline-flex min-h-[44px] items-center hover:text-[#7A00B8]"
            >
              Home
            </TransitionLink>
            <span className="text-[#AE00FF]" aria-hidden="true">
              /
            </span>
            <TransitionLink
              href="/services"
              className="inline-flex min-h-[44px] items-center hover:text-[#7A00B8]"
            >
              Services
            </TransitionLink>
            <span className="text-[#AE00FF]" aria-hidden="true">
              /
            </span>
            <span className="font-medium text-[#7A00B8]">
              {landing.shortLabel}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="mb-4 inline-flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-white/95 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0A] shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#AE00FF] shadow-[0_0_8px_#AE00FF]" />
                  {landing.eyebrow}
                </span>
                <span className="font-mono text-xs text-[#7A00B8]">
                  Est. Delivery: {landing.timeline}
                </span>
              </div>

              <MaskedLines
                as="h1"
                immediate
                className="max-w-3xl"
                lines={[landing.h1]}
                lineClassName="font-display text-[clamp(2.2rem,4.2vw,3.65rem)] font-extrabold leading-[1.06] tracking-[-0.03em] bg-gradient-to-r from-[#0A0A0A] via-[#2F1547] to-[#AE00FF] bg-clip-text text-transparent"
              />

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2D3748] sm:text-lg">
                {landing.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  href={contactHref}
                  size="lg"
                  onClick={() =>
                    trackEvent("consultation_click", {
                      cta_label: "hero_discuss_project",
                      location: landing.slug,
                    })
                  }
                >
                  <span>{landing.ctaButtonLabel || "Discuss Your Project"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  href={whatsappUrl}
                  external
                  variant="secondary"
                  size="lg"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      location: landing.slug,
                      intent: "consultation",
                    })
                  }
                >
                  <Phone className="h-4 w-4 text-[#AE00FF]" />
                  <span>WhatsApp Consultation</span>
                </MagneticButton>

                <a
                  href="#service-projects"
                  onClick={(e) => {
                    trackEvent("service_enquiry", {
                      service_id: landing.slug,
                      location: "hero_view_projects",
                    });
                    scrollToProjects(e);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 font-mono text-xs font-medium text-[#7A00B8] underline-offset-4 hover:text-[#AE00FF] hover:underline"
                >
                  <span>View Relevant Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC] p-5 sm:p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
                  Direct Specialist Delivery
                </span>
                <p className="mt-2 font-display text-lg font-extrabold text-[#0A0A0A]">
                  {portfolioData.personal.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#2D3748]">
                  {portfolioData.personal.role} · Founder, Zaynlo Advertising Agency
                </p>
                <div className="mt-4 space-y-2 border-t border-[#EAE2F0] pt-4 font-mono text-xs text-[#2D3748]">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#AE00FF]" aria-hidden="true" />
                    <span>{portfolioData.personal.location}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#AE00FF]" aria-hidden="true" />
                    <span>24-Hour Enquiry Response · {portfolioData.personal.timezone}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#AE00FF]" aria-hidden="true" />
                    <span>Full Code, Domain &amp; Account Ownership</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. SERVICE INTRODUCTION & DIRECT GEO ANSWER
      ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="rounded-3xl border border-[#EAE2F0] bg-[#FAF7FC]/85 p-6 sm:p-9">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
            <Sparkles className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
            Service Overview
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
            {landing.directAnswerTitle}
          </h2>
          <p className="mt-3 max-w-4xl text-base leading-relaxed text-[#2D3748] sm:text-lg">
            {landing.directAnswerText}
          </p>
        </div>

        {/* ===================================================================
            3. BUSINESS PROBLEMS ADDRESSED
        =================================================================== */}
        <div className="mt-14">
          <SectionHeader
            eyebrow="Business Challenges Solved"
            title="Friction points this service removes."
            description="Practical problems frequently seen across legacy websites, regional storefronts, and growing teams."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {landing.problemsAddressed.map((problem, idx) => (
              <RevealFade key={problem.title} delay={idx * 0.05}>
                <SpotlightCard enableTilt={false} className="h-full">
                  <div className="p-6">
                    <span className="font-mono text-xs font-medium text-[#7A00B8]">
                      Challenge 0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-extrabold tracking-tight text-[#0A0A0A] sm:text-xl">
                      {problem.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#2D3748] sm:text-[15px]">
                      {problem.description}
                    </p>
                  </div>
                </SpotlightCard>
              </RevealFade>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CORE SERVICE OFFERINGS & SCOPE
      ===================================================================== */}
      <section className="border-y border-[#EAE2F0] bg-[#FAF7FC]/75 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Service Deliverables"
            title={`What is included in ${landing.shortLabel}.`}
            description="Focused implementation designed cleanly around maintainability, speed, and real business enquiries."
            rightSlot={
              <MagneticButton
                href={contactHref}
                variant="secondary"
                size="md"
                onClick={() =>
                  trackEvent("consultation_click", {
                    cta_label: "offerings_request_quote",
                    location: landing.slug,
                  })
                }
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4 text-[#AE00FF]" />
              </MagneticButton>
            }
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {landing.offerings.map((item, idx) => (
              <RevealFade key={item.title} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#EAE2F0] bg-white p-6 transition-all duration-300 hover:border-[#AE00FF]/40 hover:shadow-[0_16px_34px_-18px_rgba(174,0,255,0.2)]">
                  <div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#AE00FF]/10 text-[#AE00FF]">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight text-[#0A0A0A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealFade>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FEATURES, BENEFITS & COMPARISON MATRIX
      ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeader
          eyebrow="Business Outcomes"
          title="Built for everyday usability and measurable speed."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {landing.benefits.map((benefit, idx) => (
            <RevealFade key={benefit.title} delay={idx * 0.05}>
              <div className="flex h-full items-start gap-3.5 rounded-2xl border border-[#EAE2F0] bg-white p-6">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#AE00FF] text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#0A0A0A]">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#2D3748]">
                    {benefit.detail}
                  </p>
                </div>
              </div>
            </RevealFade>
          ))}
        </div>

        {landing.comparisonRows && landing.comparisonRows.length > 0 && (
          <div className="mt-12">
            <h3 className="font-display text-xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-2xl">
              {landing.comparisonHeading}
            </h3>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#EAE2F0]">
              <table className="w-full min-w-[640px] border-collapse bg-white text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EAE2F0] bg-[#FAF7FC] font-mono text-xs uppercase tracking-wider text-[#7A00B8]">
                    <th className="px-5 py-3.5">Option</th>
                    <th className="px-5 py-3.5">Best Suited For</th>
                    <th className="px-5 py-3.5">Key Strengths</th>
                    <th className="px-5 py-3.5">Practical Tradeoff</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE2F0] text-[#2D3748]">
                  {landing.comparisonRows.map((row) => (
                    <tr key={row.option}>
                      <td className="px-5 py-4 font-display font-bold text-[#0A0A0A]">
                        {row.option}
                      </td>
                      <td className="px-5 py-4">{row.bestFor}</td>
                      <td className="px-5 py-4">{row.strengths}</td>
                      <td className="px-5 py-4">{row.consideration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===================================================================
            6. TECHNOLOGIES & TOOLING
        =================================================================== */}
        <div className="mt-12 rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC] p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <Code2 className="h-4 w-4 text-[#AE00FF]" aria-hidden="true" />
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
              Core Technologies &amp; Engineering Stack
            </h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {landing.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#EAE2F0] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#0A0A0A]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. VERIFIED PORTFOLIO CASE STUDIES & SYSTEMS PROOF
      ===================================================================== */}
      <section
        id="service-projects"
        className="scroll-mt-28 border-t border-[#EAE2F0] bg-[#FAF7FC]/60 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Portfolio Proof"
            title="Verified client websites & engineered systems."
            description="Inspect live projects and implemented systems demonstrating this capability in production."
            rightSlot={
              <MagneticButton
                href="/work"
                variant="secondary"
                size="md"
                onClick={() =>
                  trackEvent("portfolio_click", {
                    project_slug: "all",
                    project_category: landing.shortLabel,
                    location: landing.slug,
                  })
                }
              >
                <span>View All 28 Projects</span>
                <ArrowUpRight className="h-4 w-4 text-[#AE00FF]" />
              </MagneticButton>
            }
          />

          {resumeSystems.length > 0 && (
            <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {resumeSystems.map((sys) => (
                <div
                  key={sys.id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#AE00FF]/25 bg-white p-6"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#7A00B8]">
                      Engineered System
                    </span>
                    <h3 className="mt-2 font-display text-lg font-extrabold text-[#0A0A0A]">
                      {sys.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                      {sys.description}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#EAE2F0] pt-3 font-mono text-xs text-[#7A00B8]">
                    Stack: {sys.technologies}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} showIndex={false} />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8 & 9. DARK OBSIDIAN BAND — WHY CHOOSE MUHAMMED SHAFI & PROCESS
      ===================================================================== */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#07060B] py-16 text-white sm:py-20">
        <DarkMotionBackdrop />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            tone="dark"
            eyebrow="Why Choose Muhammed Shafi"
            title="Direct engineering without agency overhead."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {landing.whyChoosePoints.map((point, idx) => (
              <RevealFade key={point.title} delay={idx * 0.05}>
                <SpotlightCard variant="dark" enableTilt={false} className="h-full">
                  <div className="p-6 sm:p-7">
                    <h3 className="font-display text-xl font-extrabold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B8B2C8] sm:text-[15px]">
                      {point.detail}
                    </p>
                  </div>
                </SpotlightCard>
              </RevealFade>
            ))}
          </div>

          <ScrollHairline tone="dark" className="my-12" />

          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D966FF]">
              Development Workflow
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
              How projects move cleanly from brief to launch.
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {landing.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#AE00FF] font-mono text-xs font-medium text-white shadow-[0_0_20px_rgba(174,0,255,0.45)]">
                    {step.step}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B2C8]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10 & 11. PRICING CONSULTATION GUIDANCE & GENUINE SERVICE AREAS
      ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#EAE2F0] bg-[#FAF7FC] p-6 sm:p-8 lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
              Scope &amp; Estimation
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
              {landing.pricingGuidance.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2D3748] sm:text-base">
              {landing.pricingGuidance.summary}
            </p>
            <ul className="mt-5 space-y-2.5">
              {landing.pricingGuidance.scopeFactors.map((factor) => (
                <li
                  key={factor}
                  className="flex items-start gap-2.5 text-sm text-[#0A0A0A]"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#AE00FF] text-white">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <MagneticButton
                href={contactHref}
                size="md"
                onClick={() =>
                  trackEvent("consultation_click", {
                    cta_label: "pricing_request_quote",
                    location: landing.slug,
                  })
                }
              >
                <span>Request a Custom Scope Estimate</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="rounded-3xl border border-[#EAE2F0] bg-white p-6 sm:p-8 lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
              Service Availability
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A]">
              Serving Kerala &amp; remote clients cleanly.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2D3748]">
              Based physically in <strong className="text-[#0A0A0A]">Pattambi, Kerala (679307)</strong>, with direct regional consultations and structured remote delivery across India and international teams.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {landing.serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3 py-1.5 font-mono text-xs text-[#2D3748]"
                >
                  {area}
                </span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#EAE2F0] pt-4 text-xs">
              <span className="font-mono uppercase tracking-wider text-[#2D3748]/70">
                Location Guides:
              </span>
              {locationLandingPages.map((loc) => (
                <TransitionLink
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#DFD2EE] bg-white px-3 py-1 font-medium text-[#7A00B8] hover:border-[#AE00FF]"
                >
                  {loc.locationName}
                </TransitionLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          12. SERVICE-SPECIFIC FREQUENTLY ASKED QUESTIONS (FAQPage Synced)
      ===================================================================== */}
      <section className="border-y border-[#EAE2F0] bg-[#FAF7FC] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Service FAQ"
            title="Common questions before starting."
          />

          <div className="divide-y divide-[#EAE2F0] rounded-2xl border border-[#EAE2F0] bg-white">
            {landing.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <h3 className="m-0">
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`panel-${faq.id}`}
                      id={`trigger-${faq.id}`}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FAF7FC]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#AE00FF]"
                    >
                      <span className="font-display text-base font-bold tracking-tight text-[#0A0A0A] sm:text-lg">
                        {faq.question}
                      </span>
                      <m.span
                        aria-hidden="true"
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.22 }}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-[#AE00FF] bg-[#AE00FF] text-white"
                            : "border-[#EAE2F0] bg-[#FAF7FC] text-[#0A0A0A]"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </m.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={`panel-${faq.id}`}
                        role="region"
                        aria-labelledby={`trigger-${faq.id}`}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: "auto", opacity: 1 }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#2D3748] sm:text-base">
                          {faq.answer}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          13 & 14. RELATED SERVICES & RELATED ARTICLES + CONVERSION CTA
      ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
                Related Capabilities
              </span>
              <TransitionLink
                href="/services"
                className="inline-flex min-h-[44px] items-center font-mono text-xs text-[#7A00B8] hover:text-[#AE00FF]"
              >
                All Services Overview →
              </TransitionLink>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedServices.map((rel) => (
                <TransitionLink
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  onClick={() =>
                    trackEvent("service_enquiry", {
                      service_id: rel.slug,
                      location: `related_from_${landing.slug}`,
                    })
                  }
                  className="group flex flex-col justify-between rounded-2xl border border-[#EAE2F0] bg-white p-5 transition-all hover:border-[#AE00FF]/45 hover:bg-[#FAF7FC]"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#7A00B8]">
                      {rel.timeline}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold text-[#0A0A0A] group-hover:text-[#7A00B8]">
                      {rel.shortLabel}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#7A00B8]">
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </TransitionLink>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
                Related Engineering Notes
              </span>
              <TransitionLink
                href="/blog"
                className="inline-flex min-h-[44px] items-center font-mono text-xs text-[#7A00B8] hover:text-[#AE00FF]"
              >
                View Blog →
              </TransitionLink>
            </div>

            <div className="mt-4 space-y-3">
              {relatedBlogs.map((post) => (
                <TransitionLink
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  onClick={() =>
                    trackEvent("blog_cta_click", {
                      post_slug: post.slug,
                      location: `service_${landing.slug}`,
                    })
                  }
                  className="group block rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/80 p-4 transition-all hover:border-[#AE00FF]/45 hover:bg-white"
                >
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#7A00B8]">
                    <BookOpen className="h-3 w-3 text-[#AE00FF]" aria-hidden="true" />
                    <span>{post.category}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {post.date}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0A0A0A] group-hover:text-[#7A00B8]">
                    {post.title}
                  </h3>
                </TransitionLink>
              ))}
            </div>
          </div>
        </div>

        {/* 15. FINAL CONVERSION CTA STRIP */}
        <div className="mt-14 rounded-3xl border border-[#EAE2F0] bg-[#FAF7FC] p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
                Next Step
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                {landing.ctaHeading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2D3748] sm:text-base">
                {landing.ctaDescription}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <MagneticButton
                href={contactHref}
                size="lg"
                onClick={() =>
                  trackEvent("consultation_click", {
                    cta_label: "bottom_contact_me",
                    location: landing.slug,
                  })
                }
              >
                <span>{landing.ctaButtonLabel || "Contact Me"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href={whatsappUrl}
                external
                variant="secondary"
                size="lg"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    location: `bottom_${landing.slug}`,
                    intent: "consultation",
                  })
                }
              >
                <Phone className="h-4 w-4 text-[#AE00FF]" />
                <span>WhatsApp</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
