"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface MaskedLinesProps {
  lines: string[];
  as?: "div" | "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delayOffset?: number;
  immediate?: boolean;
}

export function MaskedLines({
  lines,
  as: Component = "div",
  className = "",
  lineClassName = "",
  delayOffset = 0,
  immediate = false,
}: MaskedLinesProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: 0.05 });
  const shouldShow = immediate || isInView;

  if (prefersReducedMotion) {
    return (
      <Component className={className}>
        {lines.map((line, i) => (
          <span key={i} className={`block ${lineClassName}`}>
            {line}
          </span>
        ))}
      </Component>
    );
  }

  return (
    <Component
      ref={wrapperRef as React.Ref<never>}
      className={className}
    >
      {lines.map((line, idx) => (
        <span
          key={idx}
          className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
        >
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            animate={
              shouldShow ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }
            }
            transition={{
              duration: 0.68,
              delay: delayOffset + idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`block ${lineClassName}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}

interface RevealFadeProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function RevealFade({
  children,
  delay = 0,
  className = "",
  y = 18,
}: RevealFadeProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.56,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollHairline({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const prefersReducedMotion = useSafeReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(trackRef, { once: true, amount: 0.05 });
  const trackBg = tone === "dark" ? "bg-white/10" : "bg-[#EAE2F0]";

  if (prefersReducedMotion) {
    return <div className={`h-px w-full ${trackBg} ${className}`} />;
  }

  return (
    <div
      ref={trackRef}
      className={`relative h-px w-full overflow-hidden ${trackBg} ${className}`}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full w-full origin-left bg-gradient-to-r ${
          tone === "dark"
            ? "from-[#AE00FF] via-[#D966FF] to-transparent"
            : "from-[#7A00B8] via-[#AE00FF]/75 to-[#EAE2F0]"
        }`}
      />
    </div>
  );
}

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  as?: "h2" | "h3";
  description?: string;
  rightSlot?: React.ReactNode;
  tone?: "light" | "dark";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  as = "h2",
  description,
  rightSlot,
  tone = "light",
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div className="mb-7 flex flex-col justify-between gap-4 md:mb-8 md:flex-row md:items-end">
      <div className="min-w-0 max-w-xl">
        <RevealFade y={12}>
          <div className="mb-2 inline-flex items-center gap-2">
            {index ? (
              <>
                <span
                  className={`font-mono text-xs font-medium tracking-widest ${
                    isDark ? "text-[#D966FF]" : "text-[#7A00B8]"
                  }`}
                >
                  {index}
                </span>
                <span
                  className={`h-px w-6 ${
                    isDark ? "bg-[#AE00FF]/60" : "bg-[#AE00FF]/45"
                  }`}
                />
              </>
            ) : (
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isDark
                    ? "bg-[#D966FF] shadow-[0_0_8px_#D966FF]"
                    : "bg-[#AE00FF] shadow-[0_0_8px_#AE00FF]"
                }`}
              />
            )}
            <span
              className={`font-mono text-xs uppercase tracking-[0.18em] ${
                isDark ? "text-[#D966FF]" : "text-[#7A00B8]"
              }`}
            >
              {eyebrow}
            </span>
          </div>
        </RevealFade>
        <MaskedLines
          as={as}
          lines={[title]}
          lineClassName={`font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl lg:text-[3.1rem] leading-[1.05] bg-clip-text text-transparent ${
            isDark
              ? "bg-gradient-to-r from-white via-[#B8B0CA] to-[#AE00FF]"
              : "bg-gradient-to-r from-[#0A0A0A] via-[#2F1547] to-[#AE00FF]"
          }`}
        />
        {description && (
          <RevealFade delay={0.1} y={14}>
            <p
              className={`mt-2 max-w-lg text-base leading-relaxed ${
                isDark ? "text-[#B8B2C8]" : "text-[#2D3748]"
              }`}
            >
              {description}
            </p>
          </RevealFade>
        )}
      </div>
      {rightSlot && (
        <RevealFade delay={0.14} y={12} className="shrink-0">
          {rightSlot}
        </RevealFade>
      )}
    </div>
  );
}
