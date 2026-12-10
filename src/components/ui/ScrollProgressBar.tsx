"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useSafeReducedMotion();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#7A00B8] via-[#AE00FF] to-[#D966FF] shadow-[0_0_16px_rgba(174,0,255,0.8)]"
      />
    </div>
  );
}
