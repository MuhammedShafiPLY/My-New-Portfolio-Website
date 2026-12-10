"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

/**
 * Scroll-linked orbital & geometric motion graphics layer for dark contrast sections.
 * Rotates precision SVG rings, translates parallax wireframes, and drives a vertical
 * scroll-progress laser track as the user scrolls through the section.
 */
export function DarkMotionBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  const rotateOuter = useTransform(smoothProgress, [0, 1], [0, 90]);
  const rotateInner = useTransform(smoothProgress, [0, 1], [45, -75]);
  const parallaxY = useTransform(smoothProgress, [0, 1], [-45, 55]);
  const scaleOrb = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1.08, 0.94]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle architectural dark grid */}
      <div className="bg-arch-grid-dark absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_50%,transparent_100%)]" />

      {/* Scroll-reactive electric violet #AE00FF ambient aura */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: parallaxY, scale: scaleOrb }
        }
        className="absolute -right-28 top-12 h-[460px] w-[460px] rounded-full blur-3xl sm:h-[580px] sm:w-[580px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(174, 0, 255, 0.24) 0%, rgba(122, 0, 184, 0.08) 48%, transparent 72%)",
          }}
        />
      </motion.div>

      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        className="absolute -left-32 bottom-10 h-[360px] w-[360px] rounded-full blur-3xl"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(174, 0, 255, 0.16) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Precision Scroll-Driven Geometric Orbital Rings */}
      <div className="absolute right-[6%] top-[12%] hidden h-[360px] w-[360px] opacity-40 lg:block">
        <motion.svg
          viewBox="0 0 360 360"
          className="h-full w-full"
          style={prefersReducedMotion ? undefined : { rotate: rotateOuter }}
        >
          <circle
            cx="180"
            cy="180"
            r="168"
            fill="none"
            stroke="rgba(174, 0, 255, 0.35)"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle cx="180" cy="12" r="4" fill="#AE00FF" />
          <circle cx="348" cy="180" r="3" fill="#D966FF" />
        </motion.svg>

        <motion.svg
          viewBox="0 0 360 360"
          className="absolute inset-0 h-full w-full"
          style={prefersReducedMotion ? undefined : { rotate: rotateInner }}
        >
          <circle
            cx="180"
            cy="180"
            r="118"
            fill="none"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="1"
          />
          <rect
            x="176"
            y="58"
            width="8"
            height="8"
            rx="2"
            fill="#AE00FF"
          />
          <line
            x1="180"
            y1="26"
            x2="180"
            y2="46"
            stroke="#AE00FF"
            strokeWidth="1.5"
          />
          <line
            x1="180"
            y1="314"
            x2="180"
            y2="334"
            stroke="#AE00FF"
            strokeWidth="1.5"
          />
        </motion.svg>
      </div>
    </div>
  );
}
