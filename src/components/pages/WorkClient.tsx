"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { MaskedLines, RevealFade, ScrollHairline } from "@/components/ui/MaskedReveal";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function WorkClient() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const prefersReducedMotion = useSafeReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return portfolioData.projects;
    return portfolioData.projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
      {/* Page Header */}
      <div className="max-w-3xl">
        <RevealFade y={12}>
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span className="font-mono text-xs font-medium text-[#7A00B8]">
              01
            </span>
            <span className="h-px w-6 bg-[#AE00FF]/45" />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
              Selected Archive
            </span>
          </div>
        </RevealFade>

        <MaskedLines
          as="h1"
          immediate
          className="mt-1 max-w-2xl"
          lines={["Work & Case Studies"]}
          lineClassName="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl lg:text-[3.25rem]"
        />

        <RevealFade delay={0.14} y={16}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#2D3748] sm:text-lg">
            {portfolioData.projects.length} live client websites and case
            studies across digital agencies, e-commerce, corporate finance,
            education, healthcare, architecture, and hospitality.
          </p>
        </RevealFade>
      </div>

      {/* Category Filter Pills with Framer Motion layoutId */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE2F0] pb-6">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {portfolioData.projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                suppressHydrationWarning
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "border border-[#EAE2F0] bg-[#FAF7FC] text-[#2D3748] hover:border-[#AE00FF]/45 hover:text-[#7A00B8]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 400, damping: 32 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-[#AE00FF] shadow-[0_0_22px_rgba(174,0,255,0.48)]"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-[#7A00B8]">
          Showing {String(filteredProjects.length).padStart(2, "0")} /{" "}
          {String(portfolioData.projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* Filterable Project Grid */}
      <h2 className="sr-only">Client Portfolio Projects</h2>
      <motion.div
        layout={!prefersReducedMotion}
        className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <ScrollHairline className="mt-20" />
    </div>
  );
}
