"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Code2,
  Compass,
  Globe,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  portfolioData,
  type BlogPostItem,
  type ProjectItem,
  type ResumeProjectHighlight,
} from "@/data/portfolioData";
import type { LocationLandingPageData } from "@/data/locationLandingPages";
import type { ServiceLandingPageData } from "@/data/serviceLandingPages";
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

interface LocationLandingClientProps {
  location: LocationLandingPageData;
  featuredProjects: ProjectItem[];
  resumeSystems: ResumeProjectHighlight[];
  relatedServices: ServiceLandingPageData[];
  relatedLocations: LocationLandingPageData[];
  relatedBlogs: BlogPostItem[];
}

export function LocationLandingClient({
  location,
  featuredProjects,
  resumeSystems,
  relatedServices,
  relatedLocations,
  relatedBlogs,
}: LocationLandingClientProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    location.faqs[0]?.id ?? null
  );

  const whatsappDigits = portfolioData.personal.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    location.whatsappPrefill
  )}`;
  const contactHref = `/contact?location=${encodeURIComponent(
    location.contactLocationParam
  )}`;

  const scrollToProjects = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const el = document.getElementById("location-projects");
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
          1. HERO SECTION & UNIQUE LOCATION H1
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
              href="/locations"
              className="inline-flex min-h-[44px] items-center hover:text-[#7A00B8]"
            >
              Locations
            </TransitionLink>
            <span className="text-[#AE00FF]" aria-hidden="true">
              /
            </span>
            <span className="font-medium text-[#7A00B8]">
              {location.shortLabel}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="mb-4 inline-flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-white/95 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0A] shadow-sm">
                  <MapPin className="h-3.5 w-3.5 text-[#7A00B8]" />
                  {location.eyebrow}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#AE00FF]/25 bg-[#AE00FF]/10 px-3 py-1 font-mono text-xs text-[#7A00B8]">
                  <Sparkles className="h-3 w-3" />
                  {location.serviceBaseBadge}
                </span>
              </div>

              <MaskedLines
                as="h1"
                immediate
                lines={[location.h1]}
                className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl lg:leading-[1.04]"
              />

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2D3748] sm:text-lg">
                {location.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  href={contactHref}
                  size="lg"
                  onClick={() =>
                    trackEvent("consultation_click", {
                      source: `location_${location.slug}_hero`,
                      service: location.primaryKeyword,
                    })
                  }
                >
                  <span>Discuss Your {location.shortLabel} Project</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  href={whatsappUrl}
                  external
                  variant="secondary"
                  size="lg"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      source: `location_${location.slug}_hero`,
                    })
                  }
                >
                  <Phone className="h-4 w-4 text-[#7A00B8]" />
                  <span>WhatsApp Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <a
                  href="#location-projects"
                  onClick={scrollToProjects}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-3 font-mono text-xs font-medium uppercase tracking-wider text-[#7A00B8] underline decoration-[#AE00FF]/40 underline-offset-4 transition-colors hover:text-[#AE00FF]"
                >
                  <span>View Related Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#EAE2F0] bg-white/95 p-5 shadow-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
                  Direct Answer
                </p>
                <p className="mt-2 font-display text-sm font-bold text-[#0A0A0A]">
                  {location.geoDirectAnswer.question}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#2D3748]">
                  {location.geoDirectAnswer.answer}
                </p>
                <div className="mt-4 border-t border-[#EAE2F0] pt-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#2D3748]">
                    Service Base
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#0A0A0A]">
                    {portfolioData.personal.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. LOCAL AVAILABILITY, NEARBY LOCALITIES & REQUIREMENTS
      ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <ScrollHairline className="mb-10" />

        <div className="mb-10 rounded-2xl border border-[#EAE2F0] bg-white p-6 shadow-sm sm:p-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                Local Service Coverage & Transparency
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#0A0A0A] sm:text-2xl">
                Serving {location.districtLabel}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2D3748] sm:text-base">
                {location.serviceAvailabilityNote}
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[#2D3748]/80">
                Areas & Corridors Covered
              </p>
              <div className="flex flex-wrap gap-2">
                {location.nearbyLocalities.map((locality) => (
                  <span
                    key={locality}
                    className="inline-flex min-h-[36px] items-center rounded-full border border-[#EAE2F0] bg-[#FAF8FC] px-3 py-1 font-mono text-xs font-medium text-[#0A0A0A]"
                  >
                    {locality}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <SectionHeader
          eyebrow="Local Needs"
          title={`What Businesses in ${location.locationName} Need Online`}
          description="Practical problems local buyers, clients, and operations teams run into when growing online."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {location.localBusinessNeeds.map((need, idx) => (
            <RevealFade key={need.title} delay={idx * 0.04}>
              <SpotlightCard className="h-full p-6">
                <span className="font-mono text-xs font-medium text-[#7A00B8]">
                  0{idx + 1} · {location.shortLabel.toUpperCase()} PRIORITY
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0A0A0A]">
                  {need.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2D3748]">
                  {need.description}
                </p>
              </SpotlightCard>
            </RevealFade>
          ))}
        </div>
      </section>

      {/* =====================================================================
          3. CORRIDOR SPOTLIGHT (CONDITIONAL — PERINTHALMANNA FOR MALAPPURAM)
      ===================================================================== */}
      {location.corridorSpotlight && (
        <section
          id="perinthalmanna"
          className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 sm:pb-16"
        >
          <div className="rounded-3xl border border-[#AE00FF]/25 bg-gradient-to-br from-[#FAF7FD] via-white to-[#F4ECF9] p-6 sm:p-9">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#AE00FF]/30 bg-white px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#7A00B8]">
                <Compass className="h-3.5 w-3.5" />
                {location.corridorSpotlight.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
                {location.corridorSpotlight.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#2D3748] sm:text-base">
                {location.corridorSpotlight.summary}
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
              {location.corridorSpotlight.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#EAE2F0] bg-white/95 p-5 shadow-sm"
                >
                  <h3 className="font-display text-base font-bold text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          4. AVAILABLE SERVICES & INDUSTRY WEBSITE SOLUTIONS (DARK CONTRAST)
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] py-14 text-white sm:py-18">
        <DarkMotionBackdrop />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            tone="dark"
            eyebrow="Service Stack"
            title={`Web Development Services in ${location.locationName}`}
            description="Choose the architecture aligned with your team's editing workflow, budget, and scalability."
            rightSlot={
              <MagneticButton href="/services" variant="dark-outline">
                <span>All Service Guides</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            }
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {location.availableServices.map((srv) => (
              <RevealFade key={srv.serviceSlug}>
                <TransitionLink
                  href={`/services/${srv.serviceSlug}`}
                  onClick={() =>
                    trackEvent("service_enquiry", {
                      service: srv.title,
                      source: `location_${location.slug}_stack`,
                    })
                  }
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#141417]/90 p-5 transition-colors hover:border-[#AE00FF]/60"
                >
                  <div>
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#AE00FF]/35 bg-[#AE00FF]/15 text-[#D966FF]">
                      <Layers className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-base font-bold text-white transition-colors group-hover:text-[#D966FF]">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                      {srv.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#D966FF]">
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </TransitionLink>
              </RevealFade>
            ))}
          </div>

          <div className="mt-14 border-t border-white/10 pt-12">
            <div className="mb-6 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D966FF]">
                Sector Capabilities
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Industry-Specific Website Solutions
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                The industry architectures below outline practical website blueprints suited for{" "}
                {location.locationName} businesses (illustrative solution capabilities, distinct from verified portfolio deployments listed next).
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {location.industrySolutions.map((sol) => (
                <div
                  key={sol.industry}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141417]/95 p-5"
                >
                  <div>
                    <span className="inline-block rounded-full border border-[#AE00FF]/30 bg-[#AE00FF]/15 px-3 py-1 font-mono text-[11px] text-[#D966FF]">
                      {sol.industry}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {sol.solutionTitle}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                      {sol.description}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-white/60">
                    {sol.recommendedStack}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. VERIFIED PORTFOLIO CASE STUDIES & ENGINEERING SYSTEMS
      ===================================================================== */}
      <section
        id="location-projects"
        className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
      >
        <SectionHeader
          eyebrow="Portfolio Proof"
          title="Verified Builds & Production Case Studies"
          description="Live client websites and applications built with clean typography, responsive engineering, and performance discipline."
          rightSlot={
            <MagneticButton href="/work" variant="secondary">
              <span>All {portfolioData.projects.length} Case Studies</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          }
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <RevealFade key={project.id} delay={idx * 0.04}>
              <ProjectCard project={project} priority={idx === 0} />
            </RevealFade>
          ))}
        </div>

        {resumeSystems.length > 0 && (
          <div className="mt-10 rounded-3xl border border-[#EAE2F0] bg-[#FAF8FC] p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                  Custom Engineering Systems
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0A0A0A]">
                  Verified Full-Stack Software & Automation Architectures
                </h3>
              </div>
              <TransitionLink
                href="/services/full-stack-development"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium text-[#7A00B8] underline decoration-[#AE00FF]/40 underline-offset-4 hover:text-[#AE00FF]"
              >
                <span>Explore Full Stack Development</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </TransitionLink>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {resumeSystems.map((sys) => (
                <div
                  key={sys.id}
                  className="rounded-2xl border border-[#EAE2F0] bg-white p-5"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-[#7A00B8]" />
                    <span className="font-mono text-[11px] font-medium text-[#7A00B8]">
                      {sys.technologies}
                    </span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-[#0A0A0A]">
                    {sys.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#2D3748]">
                    {sys.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* =====================================================================
          6. CREDENTIALS, BUSINESS BENEFITS, PROCESS & PRICING APPROACH
      ===================================================================== */}
      <section className="border-y border-[#EAE2F0] bg-[#FAF8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#EAE2F0] bg-white p-6 shadow-sm">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                  <ShieldCheck className="h-4 w-4" />
                  Verified Experience & Trust
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0A0A0A]">
                  Why Work With Muhammed Shafi
                </h2>
                <ul className="mt-4 space-y-3">
                  {location.credentialsSummary.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2D3748]"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#7A00B8]" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[#EAE2F0] pt-4">
                  <TransitionLink
                    href="/about"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium text-[#7A00B8] hover:text-[#AE00FF]"
                  >
                    <span>Read Full Background & Credentials</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </TransitionLink>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                Commercial Impact
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                Tangible Business Outcomes
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {location.businessBenefits.map((benefit) => (
                  <SpotlightCard key={benefit.title} className="h-full p-5">
                    <h3 className="font-display text-base font-bold text-[#0A0A0A]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                      {benefit.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>

          {/* Development Process */}
          <div className="mt-12 border-t border-[#EAE2F0] pt-12">
            <SectionHeader
              eyebrow="Workflow"
              title={`Consultation & Launch Process for ${location.shortLabel}`}
              description="Transparent milestones from scoping call to Google-indexed launch."
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {location.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-[#EAE2F0] bg-white p-5"
                >
                  <span className="font-mono text-xs font-bold tracking-widest text-[#7A00B8]">
                    STEP {step.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#0A0A0A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#2D3748] sm:text-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Pricing Guidance */}
          <div className="mt-10 rounded-2xl border border-[#EAE2F0] bg-white p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                  Pricing Approach
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#0A0A0A] sm:text-2xl">
                  {location.pricingGuidance.heading}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2D3748]">
                  {location.pricingGuidance.summary}
                </p>
              </div>
              <div className="lg:col-span-6">
                <ul className="space-y-2.5">
                  {location.pricingGuidance.factors.map((factor) => (
                    <li
                      key={factor}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#2D3748] sm:text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7A00B8]" />
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. GENUINE LOCAL AVAILABILITY & FAQ + GEO ANSWERS
      ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-12 rounded-2xl border border-[#EAE2F0] bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                <Globe className="h-3.5 w-3.5" />
                Verified Business & Contact Information
              </span>
              <h2 className="mt-2 font-display text-xl font-bold text-[#0A0A0A]">
                {portfolioData.personal.name} — {portfolioData.personal.role}
              </h2>
              <p className="mt-1.5 text-sm text-[#2D3748]">
                Base Location: {portfolioData.personal.location} · Serving{" "}
                {location.districtLabel} & Remote Worldwide
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${portfolioData.personal.phone.replace(/\s+/g, "")}`}
                onClick={() =>
                  trackEvent("phone_click", {
                    source: `location_${location.slug}_nap`,
                  })
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#FAF8FC] px-4 py-2 font-mono text-xs font-medium text-[#0A0A0A] transition-colors hover:border-[#AE00FF]"
              >
                <Smartphone className="h-3.5 w-3.5 text-[#7A00B8]" />
                <span>{portfolioData.personal.phone}</span>
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                onClick={() =>
                  trackEvent("email_click", {
                    source: `location_${location.slug}_nap`,
                  })
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#FAF8FC] px-4 py-2 font-mono text-xs font-medium text-[#0A0A0A] transition-colors hover:border-[#AE00FF]"
              >
                <span>{portfolioData.personal.email}</span>
              </a>
            </div>
          </div>
        </div>

        <SectionHeader
          eyebrow="FAQ"
          title={`Questions About Web Development in ${location.locationName}`}
          description="Straightforward answers on consultation, timelines, WordPress vs Next.js, and ownership."
        />

        <div className="space-y-3">
          {location.faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-[#EAE2F0] bg-white transition-colors hover:border-[#AE00FF]/40"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-base font-semibold text-[#0A0A0A]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#7A00B8] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`faq-panel-${faq.id}`}
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#EAE2F0]/80 px-5 pb-5 pt-3 text-sm leading-relaxed text-[#2D3748]">
                        {faq.answer}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Concise GEO Quick Answers */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {location.geoQas.map((qa) => (
            <div
              key={qa.question}
              className="rounded-2xl border border-[#EAE2F0] bg-[#FAF8FC] p-5"
            >
              <h3 className="font-display text-sm font-bold text-[#0A0A0A]">
                {qa.question}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#2D3748] sm:text-sm">
                {qa.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          8. RELATED SERVICES, REGIONAL LOCATIONS & BLOG ARTICLES
      ===================================================================== */}
      <section className="border-t border-[#EAE2F0] bg-[#FAF8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                Nearby Service Hubs
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0A0A0A]">
                Regional Locations & Service Guides
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedLocations.map((relLoc) => (
                  <TransitionLink
                    key={relLoc.slug}
                    href={`/locations/${relLoc.slug}`}
                    className="group rounded-2xl border border-[#EAE2F0] bg-white p-5 transition-colors hover:border-[#AE00FF]"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                      {relLoc.shortLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#0A0A0A] group-hover:text-[#7A00B8]">
                      {relLoc.primaryKeyword}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-[#7A00B8]">
                      <span>View Location Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </TransitionLink>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <TransitionLink
                  href="/locations"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#EAE2F0] bg-white px-4 py-2 font-mono text-xs font-medium text-[#0A0A0A] hover:border-[#AE00FF] hover:text-[#7A00B8]"
                >
                  <span>All Service Areas</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </TransitionLink>
                {relatedServices.slice(0, 3).map((srv) => (
                  <TransitionLink
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#EAE2F0] bg-white px-4 py-2 font-mono text-xs font-medium text-[#0A0A0A] hover:border-[#AE00FF] hover:text-[#7A00B8]"
                  >
                    <span>{srv.shortLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </TransitionLink>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                Engineering & Design Insights
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0A0A0A]">
                Related Technical Guides
              </h2>
              <div className="mt-5 space-y-4">
                {relatedBlogs.map((post) => (
                  <TransitionLink
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    onClick={() =>
                      trackEvent("blog_cta_click", {
                        blog_slug: post.slug,
                        source: `location_${location.slug}`,
                      })
                    }
                    className="group block rounded-2xl border border-[#EAE2F0] bg-white p-5 transition-colors hover:border-[#AE00FF]"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#7A00B8]">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5" />
                        {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-[#0A0A0A] group-hover:text-[#7A00B8]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#2D3748]">
                      {post.excerpt}
                    </p>
                  </TransitionLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. LOCATION PROJECT INQUIRY CTA
      ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="relative overflow-hidden rounded-3xl border border-[#AE00FF]/25 bg-[#0A0A0A] p-8 text-white sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-35 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(174, 0, 255, 0.55) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D966FF]">
                Start Your {location.shortLabel} Project
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {location.ctaHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                {location.ctaDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5">
              <MagneticButton
                href={contactHref}
                size="lg"
                onClick={() =>
                  trackEvent("service_enquiry", {
                    service: location.primaryKeyword,
                    source: `location_${location.slug}_cta`,
                  })
                }
              >
                <span>Request Project Quote</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={whatsappUrl}
                external
                variant="dark-outline"
                size="lg"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    source: `location_${location.slug}_cta`,
                  })
                }
              >
                <Phone className="h-4 w-4 text-[#D966FF]" />
                <span>WhatsApp Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
