"use client";

import React from "react";
import Link, { LinkProps } from "next/link";
import { LazyMotion, MotionConfig } from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const loadMotionFeatures = () =>
  import("framer-motion").then((res) => res.domAnimation);

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <LazyMotion features={loadMotionFeatures}>
      <MotionConfig reducedMotion="user">
        {/* Non-blocking CSS top shimmer; keeps initial hero HTML/LCP unblocked */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="animate-top-shimmer pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#7A00B8] via-[#AE00FF] to-[#D966FF]"
          />
        )}

        {children}
      </MotionConfig>
    </LazyMotion>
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
