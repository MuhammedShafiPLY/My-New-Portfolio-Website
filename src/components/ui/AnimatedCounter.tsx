"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({
  value,
  suffix = "",
  duration = 1.2,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const [display, setDisplay] = useState<number>(value);

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return;
    const node = ref.current;
    let rafId = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries[0]?.isIntersecting) return;
        started = true;
        observer.disconnect();

        const startTime = performance.now();
        const durationMs = duration * 1000;

        const tick = (now: number) => {
          const progress = Math.min(1, (now - startTime) / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          }
        };

        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.1 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, duration, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefersReducedMotion ? value : display}
      {suffix}
    </span>
  );
}
