"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolioData";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { SectionHeader } from "@/components/ui/MaskedReveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface HorizontalProjectsSectionProps {
  projects: ProjectItem[];
}

export function HorizontalProjectsSection({
  projects,
}: HorizontalProjectsSectionProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxShift, setMaxShift] = useState(0);
  const [sectionHeight, setSectionHeight] = useState<number | null>(null);

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!trackRef.current || !viewportRef.current) return;
        const trackWidth = trackRef.current.scrollWidth;
        const viewportWidth = viewportRef.current.clientWidth;
        const shift = Math.max(0, trackWidth - viewportWidth);
        const nextHeight = window.innerHeight + shift;
        setMaxShift((prev) => (prev === shift ? prev : shift));
        setSectionHeight((prev) => (prev === nextHeight ? prev : nextHeight));
      });
    };

    measure();

    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [projects.length]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxShift]);

  if (prefersReducedMotion) {
    return (
      <section id="projects" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work & case studies."
          description="Live client websites across digital agencies, e-commerce, finance, architecture, and hospitality."
          rightSlot={
            <TransitionLink
              href="/work"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-5 py-3 font-mono text-xs uppercase tracking-wider text-[#7A00B8] transition-all duration-300 hover:border-[#AE00FF]/50 hover:bg-white hover:shadow-[0_0_22px_rgba(174,0,255,0.22)]"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </TransitionLink>
          }
        />
        <div className="flex gap-6 overflow-x-auto pb-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="w-[84vw] shrink-0 sm:w-[400px] lg:w-[430px]"
            >
              <ProjectCard project={project} showIndex={false} compact />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={containerRef}
      style={sectionHeight ? { height: `${sectionHeight}px` } : undefined}
      className="relative min-h-[280vh] bg-white"
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-center overflow-x-clip pt-20 pb-6 sm:pt-22 sm:pb-8">
        {/* Compact Section Header */}
        <div className="mx-auto mb-5 flex w-full max-w-6xl flex-col justify-between gap-3 px-5 sm:mb-6 sm:flex-row sm:items-end sm:px-8">
          <div className="min-w-0 max-w-xl">
            <div className="mb-1.5 inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#AE00FF] shadow-[0_0_8px_#AE00FF]" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
                Projects
              </span>
            </div>
            <h2 className="bg-gradient-to-r from-[#0A0A0A] via-[#2F1547] to-[#AE00FF] bg-clip-text pb-[0.08em] font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-transparent sm:text-4xl lg:text-[2.65rem]">
              Selected work &amp; case studies.
            </h2>
            <p className="mt-1.5 text-sm text-[#2D3748] sm:text-base">
              Scroll down to glide through recent live client websites.
            </p>
          </div>
          <TransitionLink
            href="/work"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-5 py-3 font-mono text-xs uppercase tracking-wider text-[#7A00B8] transition-all duration-300 hover:border-[#AE00FF]/50 hover:bg-white hover:shadow-[0_0_22px_rgba(174,0,255,0.22)] sm:self-auto"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </TransitionLink>
        </div>

        {/* Horizontal Scrolling Track */}
        <div ref={viewportRef} className="w-full overflow-x-clip py-2">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max gap-5 pl-5 pr-5 will-change-transform sm:gap-6 sm:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] sm:pr-[max(2rem,calc((100vw-72rem)/2+2rem))]"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="w-[82vw] shrink-0 sm:w-[350px] md:w-[365px] lg:w-[380px]"
              >
                <ProjectCard project={project} showIndex={false} compact />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Horizontal Scroll Progress Indicator */}
        <div className="mx-auto mt-4 flex w-full max-w-6xl items-center gap-4 px-5 sm:mt-5 sm:px-8">
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
            <span>Scroll to explore</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#AE00FF]" />
          </span>
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#EAE2F0]">
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#7A00B8] via-[#AE00FF] to-[#D966FF]"
            />
          </div>
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-[#2D3748]/75">
            {projects.length} Projects
          </span>
        </div>
      </div>
    </section>
  );
}
