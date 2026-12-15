"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolioData";
import { trackEvent } from "@/lib/analytics";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

interface ProjectCardProps {
  project: ProjectItem;
  featuredLayout?: boolean;
  showIndex?: boolean;
  compact?: boolean;
  priority?: boolean;
}

export function ProjectCard({
  project,
  showIndex = true,
  compact = false,
  priority = false,
}: ProjectCardProps) {
  return (
    <SpotlightCard className="h-full">
      <TransitionLink
        href={`/work/${project.slug}`}
        onClick={() =>
          trackEvent("portfolio_click", {
            project_slug: project.slug,
            project_category: project.category,
            location: compact ? "home_horizontal_showcase" : "work_grid",
          })
        }
        className={`flex h-full flex-col justify-between ${
          compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
        }`}
      >
        <div>
          <ImagePlaceholder
            imageUrl={project.imageUrl}
            alt={`${project.title} — ${project.category} website developed by Muhammed Shafi`}
            label={project.imagePlaceholder.label}
            dimensions={project.imagePlaceholder.dimensions}
            aspectClassName={compact ? "aspect-[16/9]" : "aspect-[16/10]"}
            sizes={
              compact
                ? "(max-width: 640px) 84vw, 380px"
                : "(max-width: 768px) 94vw, 540px"
            }
            priority={priority}
            badgeText={showIndex ? `PROJECT ${project.index}` : undefined}
          />

          <div
            className={`${compact ? "mt-3" : "mt-6"} flex items-center justify-between gap-3`}
          >
            <div className="flex items-center gap-2.5">
              {showIndex && (
                <>
                  <span className="font-mono text-xs font-medium text-[#7A00B8]">
                    {project.index}
                  </span>
                  <span className="h-px w-4 bg-[#AE00FF]/45" />
                </>
              )}
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7A00B8]">
                {project.category}
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#2D3748]/70">
              {project.year}
            </span>
          </div>

          <div className={`${compact ? "mt-1.5" : "mt-2.5"} flex items-start justify-between gap-3`}>
            <h3
              className={`font-display font-extrabold tracking-[-0.03em] text-[#0A0A0A] transition-colors duration-200 group-hover:text-[#7A00B8] ${
                compact ? "text-lg sm:text-xl leading-snug" : "text-2xl sm:text-3xl"
              }`}
            >
              {project.title}
            </h3>
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EAE2F0] bg-[#FAF7FC] text-[#0A0A0A] transition-all duration-300 group-hover:border-[#AE00FF] group-hover:bg-[#AE00FF] group-hover:text-white group-hover:shadow-[0_0_20px_rgba(174,0,255,0.48)]">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p
            className={`text-sm leading-relaxed text-[#2D3748] ${
              compact ? "mt-1.5 line-clamp-2 text-[13px]" : "mt-2 sm:text-[15px]"
            }`}
          >
            {project.summary}
          </p>
        </div>

        <div
          className={`${
            compact ? "mt-3 pt-2.5" : "mt-6 pt-4"
          } flex flex-wrap gap-1.5 border-t border-[#EAE2F0]`}
        >
          {project.techStack.slice(0, compact ? 3 : 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-2.5 py-0.5 font-mono text-[11px] text-[#2D3748] transition-colors group-hover:border-[#AE00FF]/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </TransitionLink>
    </SpotlightCard>
  );
}
