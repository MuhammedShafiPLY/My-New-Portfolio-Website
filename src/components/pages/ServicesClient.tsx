"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Globe,
  Paintbrush,
  Plus,
  Search,
  Server,
  Smartphone,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { locationLandingPages } from "@/data/locationLandingPages";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import { getRelatedProjectsForService } from "@/lib/caseStudyHelpers";
import { trackEvent } from "@/lib/analytics";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  MaskedLines,
  RevealFade,
  SectionHeader,
} from "@/components/ui/MaskedReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { DarkMotionBackdrop } from "@/components/ui/MotionGraphics";

const iconMap = {
  Code2,
  Globe,
  Paintbrush,
  Smartphone,
  Search,
  Server,
};

export function ServicesClient() {
  const [expandedId, setExpandedId] = useState<string | null>(
    portfolioData.services[0]?.id ?? null
  );
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && portfolioData.services.some((s) => s.id === hash)) {
      const id = window.setTimeout(() => {
        setExpandedId(hash);
      }, 0);
      return () => window.clearTimeout(id);
    }
  }, []);

  return (
    <div className="pb-16 pt-32 sm:pt-40">
      {/* Page Header */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <RevealFade y={12}>
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium text-[#7A00B8]">
                01
              </span>
              <span className="h-px w-6 bg-[#AE00FF]/45" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
                Services & Capabilities
              </span>
            </div>
          </RevealFade>

          <MaskedLines
            as="h1"
            immediate
            className="max-w-2xl"
            lines={["Focused craft from", "concept to launch."]}
            lineClassName="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl lg:text-[3.25rem]"
          />

          <RevealFade delay={0.14} y={16}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#2D3748] sm:text-lg">
              Select any discipline below to inspect deliverables, core tooling,
              and estimated engagement timelines.
            </p>
          </RevealFade>
        </div>

        {/* Dedicated Specialist Service Guides */}
        <section
          aria-labelledby="specialist-services-heading"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <h2 id="specialist-services-heading" className="sr-only">
            Dedicated Specialist Service Guides
          </h2>
          {serviceLandingPages.map((landing) => (
            <TransitionLink
              key={landing.slug}
              href={`/services/${landing.slug}`}
              onClick={() =>
                trackEvent("service_enquiry", {
                  service_id: landing.slug,
                  location: "services_hub_specialist_card",
                })
              }
              className="group flex flex-col justify-between rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/85 p-5 transition-all duration-200 hover:border-[#AE00FF]/50 hover:bg-white hover:shadow-[0_14px_32px_-16px_rgba(174,0,255,0.22)]"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                  {landing.timeline}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-extrabold tracking-tight text-[#0A0A0A] group-hover:text-[#7A00B8]">
                  {landing.shortLabel}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#2D3748]">
                  {landing.metaDescription}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-[#7A00B8]">
                <span>Explore Full Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </TransitionLink>
          ))}
        </section>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/85 px-5 py-3.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D3748]/80">
            Local Delivery Guides:
          </span>
          {locationLandingPages.map((loc) => (
            <TransitionLink
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#EAE2F0] bg-white px-3.5 py-1 text-xs font-medium text-[#11081A] transition-colors hover:border-[#AE00FF] hover:text-[#7A00B8]"
            >
              Web Developer in {loc.locationName}
            </TransitionLink>
          ))}
          <TransitionLink
            href="/locations"
            className="inline-flex min-h-[44px] items-center gap-1 px-2 text-xs font-semibold text-[#7A00B8] hover:underline"
          >
            <span>All Service Areas</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </TransitionLink>
        </div>

        {/* ===================================================================
            WHITE INTERACTIVE EXPANDABLE SERVICE ROWS (01 - 04)
        =================================================================== */}
        <section className="mt-12 divide-y divide-[#EAE2F0] border-y border-[#EAE2F0]">
          {portfolioData.services.map((service, idx) => {
            const isOpen = expandedId === service.id;
            const Icon = iconMap[service.iconName];
            const relatedProjects = getRelatedProjectsForService(service);

            return (
              <RevealFade key={service.id} delay={idx * 0.06} y={14}>
                <div
                  id={service.id}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1024) {
                      setExpandedId(service.id);
                    }
                  }}
                  className={`group relative scroll-mt-28 transition-colors duration-300 ${
                    isOpen ? "bg-[#FAF7FC]" : "bg-white hover:bg-[#FAF7FC]/60"
                  }`}
                >
                  {/* Left glowing #AE00FF indicator bar when active */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-[3px] bg-[#AE00FF] shadow-[0_0_16px_rgba(174,0,255,0.75)] transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => {
                      if (!isOpen) {
                        trackEvent("service_enquiry", {
                          service_id: service.id,
                          location: "services_accordion_expand",
                        });
                      }
                      setExpandedId(isOpen ? null : service.id);
                    }}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-4 py-7 text-left sm:px-6 sm:py-9"
                  >
                    <div className="flex min-w-0 items-center gap-4 sm:gap-8">
                      <span className="shrink-0 font-mono text-xs font-medium tracking-widest text-[#7A00B8] sm:text-sm">
                        {service.index}
                      </span>

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EAE2F0] bg-white text-[#AE00FF] transition-all duration-300 group-hover:border-[#AE00FF]/50 group-hover:shadow-[0_0_18px_rgba(174,0,255,0.28)]">
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </div>

                      <div className="min-w-0">
                        <h2 className="font-display text-lg font-extrabold tracking-[-0.03em] text-[#0A0A0A] transition-colors group-hover:text-[#7A00B8] sm:text-2xl">
                          {service.title}
                        </h2>
                        <p className="mt-1 hidden text-sm text-[#2D3748] sm:block">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <span className="hidden rounded-full border border-[#EAE2F0] bg-white px-3 py-1 font-mono text-[11px] text-[#7A00B8] md:inline-block">
                        {service.timeline}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-[#AE00FF] bg-[#AE00FF] text-white shadow-[0_0_18px_rgba(174,0,255,0.5)]"
                            : "border-[#EAE2F0] bg-white text-[#0A0A0A]"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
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
                        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 px-4 pb-8 pt-2 sm:px-6 lg:grid-cols-12 lg:pl-28">
                          <div className="lg:col-span-5">
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
                              Overview
                            </span>
                            <p className="mt-2.5 text-sm leading-relaxed text-[#2D3748] sm:text-base">
                              {service.description}
                            </p>
                          </div>

                          <div className="lg:col-span-4">
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
                              Deliverables
                            </span>
                            <ul className="mt-3 space-y-2">
                              {service.deliverables.map((del) => (
                                <li
                                  key={del}
                                  className="flex items-center gap-2.5 text-sm text-[#0A0A0A]"
                                >
                                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#AE00FF] text-white">
                                    <Check className="h-2.5 w-2.5" />
                                  </span>
                                  <span>{del}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-col justify-between gap-5 lg:col-span-3">
                            <div>
                              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
                                Tools & Stack
                              </span>
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {service.tools.map((tool) => (
                                  <span
                                    key={tool}
                                    className="rounded-full border border-[#EAE2F0] bg-white px-2.5 py-1 font-mono text-[11px] text-[#2D3748]"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE2F0] pt-3">
                              <span className="font-mono text-[11px] text-[#2D3748]/75">
                                Est. Timeline: {service.timeline}
                              </span>
                              <div className="flex items-center gap-3">
                                {(service.id === "service-01" ||
                                  service.id === "service-02") && (
                                  <TransitionLink
                                    href={
                                      service.id === "service-01"
                                        ? "/services/full-stack-development"
                                        : "/services/wordpress-development"
                                    }
                                    className="font-mono text-xs text-[#2D3748] underline-offset-4 hover:text-[#7A00B8] hover:underline"
                                  >
                                    Full Guide
                                  </TransitionLink>
                                )}
                                <TransitionLink
                                  href="/contact"
                                  onClick={() =>
                                    trackEvent("service_enquiry", {
                                      service_id: service.id,
                                      location: "services_inquire_cta",
                                    })
                                  }
                                  className="font-mono text-xs font-medium text-[#7A00B8] hover:text-[#AE00FF]"
                                >
                                  Inquire →
                                </TransitionLink>
                              </div>
                            </div>
                          </div>

                          {relatedProjects.length > 0 && (
                            <div className="border-t border-[#EAE2F0] pt-5 lg:col-span-12">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
                                  Related Live Case Studies
                                </span>
                                <TransitionLink
                                  href="/work"
                                  className="font-mono text-xs text-[#7A00B8] hover:text-[#AE00FF]"
                                >
                                  View All 28 Projects →
                                </TransitionLink>
                              </div>
                              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                {relatedProjects.map((project) => (
                                  <TransitionLink
                                    key={project.id}
                                    href={`/work/${project.slug}`}
                                    onClick={() =>
                                      trackEvent("portfolio_click", {
                                        project_slug: project.slug,
                                        project_category: project.category,
                                        location: "services_related_case_study",
                                      })
                                    }
                                    className="flex items-center justify-between gap-3 rounded-xl border border-[#EAE2F0] bg-white px-4 py-3 text-left transition-colors hover:border-[#AE00FF]/50"
                                  >
                                    <div className="min-w-0">
                                      <p className="truncate font-display text-sm font-bold text-[#0A0A0A]">
                                        {project.title}
                                      </p>
                                      <p className="truncate font-mono text-[11px] text-[#2D3748]/75">
                                        {project.category} · {project.year}
                                      </p>
                                    </div>
                                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#AE00FF]" aria-hidden="true" />
                                  </TransitionLink>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              </RevealFade>
            );
          })}
        </section>
      </div>

      {/* =====================================================================
          PREMIUM DARK OBSIDIAN SECTION — 4-Step Animated Process Workflow
      ===================================================================== */}
      <section className="relative mt-24 overflow-hidden border-y border-white/10 bg-[#07060B] py-24 text-white sm:py-28">
        <DarkMotionBackdrop />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            tone="dark"
            index="02"
            eyebrow="Workflow"
            title="Four deliberate stages."
            description="A transparent, iterative process that removes guesswork and delivers predictable quality."
            rightSlot={
              <MagneticButton
                href="/contact"
                size="md"
                onClick={() =>
                  trackEvent("consultation_click", {
                    cta_label: "book_discovery_call",
                    location: "services_workflow",
                  })
                }
              >
                <span>Book a Discovery Call</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            }
          />

          <div className="relative">
            {/* Desktop horizontal glowing #AE00FF connector behind nodes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-11 hidden h-px bg-white/10 lg:block"
            >
              <m.div
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#7A00B8] via-[#AE00FF] to-[#D966FF] shadow-[0_0_16px_rgba(174,0,255,0.85)]"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {portfolioData.processSteps.map((step, idx) => (
                <RevealFade key={step.index} delay={idx * 0.1}>
                  <SpotlightCard variant="dark" className="h-full" enableTilt={false}>
                    <div className="flex h-full flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#AE00FF]/60 bg-[#AE00FF] font-mono text-xs font-medium text-white shadow-[0_0_24px_rgba(174,0,255,0.55)]">
                            {step.index}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#D966FF]">
                            Step {step.index}
                          </span>
                        </div>

                        <h3 className="mt-7 font-display text-2xl font-extrabold tracking-[-0.03em] text-white">
                          {step.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#D966FF]">
                          {step.subtitle}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-[#B8B2C8]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </RevealFade>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
