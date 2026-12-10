"use client";

import React, { useEffect, useState } from "react";
import Link, { LinkProps } from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useSafeReducedMotion();
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setShowPreloader(false);
    }, 680);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  const isPreloaderVisible = showPreloader && !prefersReducedMotion;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isPreloaderVisible && (
          <motion.div
            key="initial-preloader"
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{
              clipPath: "inset(0% 0% 100% 0%)",
              transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
            }}
            className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07060B] text-white"
            aria-hidden="true"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(174, 0, 255, 0.28), transparent 58%)",
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center gap-4"
            >
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-[#AE00FF]/50 bg-[#110E19] p-1.5 shadow-[0_0_32px_rgba(174,0,255,0.45)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={portfolioData.personal.iconUrl}
                  alt={portfolioData.personal.name}
                  className="h-full w-full rounded-xl object-contain"
                />
              </div>
              <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-gradient-to-r from-[#7A00B8] via-[#AE00FF] to-white"
                />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#E5B8FF]">
                {portfolioData.personal.name}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </MotionConfig>
  );
}

interface TransitionLinkProps extends Omit<LinkProps, "href"> {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  "aria-label"?: string;
}

export function TransitionLink({
  href,
  children,
  className,
  onClick,
  ...props
}: TransitionLinkProps) {
  return (
    <Link href={href} onClick={onClick} className={className} {...props}>
      {children}
    </Link>
  );
}
