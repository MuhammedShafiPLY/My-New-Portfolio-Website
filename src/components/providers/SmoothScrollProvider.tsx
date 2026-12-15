"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    // Preserve native mobile momentum scrolling & reduced-motion accessibility
    if (prefersReducedMotion || isCoarsePointer) return;

    let cancelled = false;
    let rafId = 0;
    let lenisInstance: Lenis | null = null;

    import("lenis").then(({ default: LenisConstructor }) => {
      if (cancelled) return;

      lenisInstance = new LenisConstructor({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      window.__lenis = lenisInstance;

      const raf = (time: number) => {
        if (cancelled || !lenisInstance) return;
        lenisInstance.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisInstance) {
        lenisInstance.destroy();
        window.__lenis = undefined;
      }
    };
  }, []);

  // Scroll to top cleanly on route changes
  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}
