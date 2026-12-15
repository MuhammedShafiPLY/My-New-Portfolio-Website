"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

function useInViewOnce(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return visible;
}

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
  const inView = useInViewOnce(wrapperRef);

  if (prefersReducedMotion || immediate) {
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
    <Component ref={wrapperRef as React.Ref<never>} className={className}>
      {lines.map((line, idx) => (
        <span
          key={idx}
          className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
        >
          <span
            style={{
              transitionDelay: `${Math.round((delayOffset + idx * 0.06) * 1000)}ms`,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 18%, 0)",
            }}
            className={`block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${lineClassName}`}
          >
            {line}
          </span>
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
  y = 12,
}: RevealFadeProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(ref);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  // Always keep opacity: 1 so SSR HTML stays 100% visible while delivering subtle GPU transform slide
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${Math.round(Math.min(delay, 0.2) * 1000)}ms`,
        transform: inView
          ? "translate3d(0, 0, 0)"
          : `translate3d(0, ${Math.min(y, 12)}px, 0)`,
      }}
      className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      {children}
    </div>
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
  const inView = useInViewOnce(trackRef);
  const trackBg = tone === "dark" ? "bg-white/10" : "bg-[#EAE2F0]";

  if (prefersReducedMotion) {
    return <div className={`h-px w-full ${trackBg} ${className}`} />;
  }

  return (
    <div
      ref={trackRef}
      className={`relative h-px w-full overflow-hidden ${trackBg} ${className}`}
    >
      <div
        style={{
          transform: inView ? "scaleX(1)" : "scaleX(0)",
        }}
        className={`h-full w-full origin-left bg-gradient-to-r transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
