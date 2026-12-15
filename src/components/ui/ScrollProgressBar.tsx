"use client";

import { useEffect, useRef } from "react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (!barRef.current) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      barRef.current.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        style={{ transform: "scaleX(0)" }}
        className="h-full origin-left bg-gradient-to-r from-[#7A00B8] via-[#AE00FF] to-[#D966FF] shadow-[0_0_16px_rgba(174,0,255,0.8)] will-change-transform"
      />
    </div>
  );
}
