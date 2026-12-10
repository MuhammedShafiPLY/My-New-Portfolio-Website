"use client";

import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export default function Template({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useSafeReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      {/* Sleek non-blocking #AE00FF route wipe laser */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 1, opacity: 0.95 }}
        animate={{ scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[3px] origin-right bg-gradient-to-r from-[#7A00B8] via-[#AE00FF] to-[#D966FF] shadow-[0_0_20px_rgba(174,0,255,0.85)]"
      />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
