"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { SkillToolItem } from "@/data/portfolioData";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

function SkillBrandIcon({ iconKey }: { iconKey: SkillToolItem["iconKey"] }) {
  switch (iconKey) {
    case "react":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <circle cx="24" cy="24" r="3.6" fill="#58C4DC" />
          <g fill="none" stroke="#58C4DC" strokeWidth="2.1">
            <ellipse cx="24" cy="24" rx="18" ry="7.2" />
            <ellipse
              cx="24"
              cy="24"
              rx="18"
              ry="7.2"
              transform="rotate(60 24 24)"
            />
            <ellipse
              cx="24"
              cy="24"
              rx="18"
              ry="7.2"
              transform="rotate(120 24 24)"
            />
          </g>
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <polygon
            points="24,5 41,14.5 41,33.5 24,43 7,33.5 7,14.5"
            fill="none"
            stroke="#539E43"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <text
            x="24"
            y="28.5"
            textAnchor="middle"
            fill="#539E43"
            fontSize="14.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <path
            d="M24 5C18 13.5 15.5 20.5 15.5 27.5C15.5 34.2 19.3 39.2 23.2 41.2V44H24.8V41.2C28.7 39.2 32.5 34.2 32.5 27.5C32.5 20.5 30 13.5 24 5Z"
            fill="#47A248"
          />
          <path
            d="M24 10V40.5"
            stroke="#2B6B2E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <text
            x="24"
            y="31"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="24"
            fontWeight="300"
            letterSpacing="-1.2"
            fontFamily="system-ui, sans-serif"
          >
            ex
          </text>
        </svg>
      );

    case "wordpress":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="17.5"
            fill="none"
            stroke="#21759B"
            strokeWidth="2.4"
          />
          <path
            d="M11 19L17.6 36.2L22.2 23.6L26.8 36.2L33.8 18.8"
            fill="none"
            stroke="#21759B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="34.5" cy="17.5" r="2.1" fill="#21759B" />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <rect x="7" y="7" width="34" height="34" rx="4" fill="#F7DF1E" />
          <text
            x="36"
            y="36"
            textAnchor="end"
            fill="#0A0A0A"
            fontSize="16"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <path
            d="M24 14C18.5 14 15.1 16.7 13.8 22.1C15.8 19.4 18.1 18.4 20.8 19.1C22.3 19.5 23.4 20.6 24.6 21.8C26.6 23.8 28.9 26.1 34 26.1C39.5 26.1 42.9 23.4 44.2 18C42.2 20.7 39.9 21.7 37.2 21C35.7 20.6 34.6 19.5 33.4 18.3C31.4 16.3 29.1 14 24 14ZM13.8 26.1C8.3 26.1 4.9 28.8 3.6 34.2C5.6 31.5 7.9 30.5 10.6 31.2C12.1 31.6 13.2 32.7 14.4 33.9C16.4 35.9 18.7 38.2 23.8 38.2C29.3 38.2 32.7 35.5 34 30.1C32 32.8 29.7 33.8 27 33.1C25.5 32.7 24.4 31.6 23.2 30.4C21.2 28.4 18.9 26.1 13.8 26.1Z"
            fill="#2DD4BF"
          />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <polygon points="9,7 39,7 36,37 24,41 12,37" fill="#E34F26" />
          <path
            d="M31 15H17.5L18.2 22.5H29.6L29 29.5L24 31.2L19 29.5L18.7 26.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <polygon points="9,7 39,7 36,37 24,41 12,37" fill="#1572B6" />
          <path
            d="M17.5 15H30.5L29.8 22H19.5M29.8 22L29 29.5L24 31.2L19 29.5L18.7 26.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <path
            d="M11 14C11 10.7 13.7 8 17 8H31C34.3 8 37 10.7 37 14V19C37 21 38.5 22.5 40 24C38.5 25.5 37 27 37 29V34C37 37.3 34.3 40 31 40H17C13.7 40 11 37.3 11 34V29C11 27 9.5 25.5 8 24C9.5 22.5 11 21 11 19V14Z"
            fill="#7952B3"
          />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="19"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            B
          </text>
        </svg>
      );

    case "photoshop":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <rect
            x="7"
            y="7"
            width="34"
            height="34"
            rx="8"
            fill="#0066CC"
          />
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="17.5"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            Ps
          </text>
        </svg>
      );

    case "illustrator":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
          <rect
            x="7"
            y="7"
            width="34"
            height="34"
            rx="8"
            fill="#FF7C00"
          />
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fill="#1D0E00"
            fontSize="17.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            Ai
          </text>
        </svg>
      );
  }
}

interface SkillsShowcaseProps {
  title: string;
  subtitle: string;
  tools: SkillToolItem[];
}

export function SkillsShowcase({
  title,
  subtitle,
  tools,
}: SkillsShowcaseProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.05 });

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-y border-white/10 bg-[#07060B] py-12 text-white sm:py-16"
    >
      {/* Subtle electric violet ambient glow matching heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 22% 20%, rgba(174, 0, 255, 0.2), transparent 62%), radial-gradient(ellipse 55% 50% at 85% 80%, rgba(174, 0, 255, 0.12), transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading matching image */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 max-w-2xl sm:mb-8"
        >
          <h2 className="bg-gradient-to-r from-white via-[#B8B0CA] to-[#AE00FF] bg-clip-text font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-transparent sm:text-4xl lg:text-[2.85rem]">
            {title}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-white/65 sm:text-base">
            {subtitle}
          </p>
        </motion.div>

        {/* 6-column x 2-row grid matching image */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6"
        >
          {tools.map((tool, idx) => (
            <motion.div
              key={tool.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={
                prefersReducedMotion || gridInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.02 }}
              className="group relative flex flex-col items-center justify-between rounded-2xl border border-white/10 bg-[#101015]/95 px-4 py-5 text-center transition-colors duration-300 hover:border-white/25 hover:bg-[#15151c]"
            >
              <span className="text-sm font-semibold tracking-tight text-white">
                {tool.name}
              </span>

              <div className="my-5 flex h-12 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <SkillBrandIcon iconKey={tool.iconKey} />
              </div>

              <div className="w-full">
                <p className="mb-2.5 font-mono text-[10px] tracking-wider text-white/55">
                  <span className="font-bold text-white">
                    {tool.proficiency}%
                  </span>{" "}
                  PROFICIENCY
                </p>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { scaleX: tool.proficiency / 100 }
                        : { scaleX: 0 }
                    }
                    animate={
                      prefersReducedMotion || gridInView
                        ? { scaleX: tool.proficiency / 100 }
                        : { scaleX: 0 }
                    }
                    transition={{
                      duration: 0.85,
                      delay: 0.1 + idx * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full w-full origin-left rounded-full"
                    style={{ backgroundColor: tool.color }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
