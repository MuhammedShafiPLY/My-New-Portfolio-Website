"use client";

import React, { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface KineticMarqueeProps {
  items: string[];
  ariaLabel?: string;
  /** Percentage of total track per second (negative moves left). ~ -1.8 to -2.2 is ideal for comfortable reading. */
  baseVelocity?: number;
}

export function KineticMarquee({
  items,
  ariaLabel = "Clients and specialties",
  baseVelocity = -1.9,
}: KineticMarqueeProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const baseX = useMotionValue(0);
  const isHoveredRef = useRef(false);
  const hoverScaleRef = useRef(1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 55,
    stiffness: 320,
  });

  const velocityFactor = useTransform(
    smoothVelocity,
    [-2000, 0, 2000],
    [-0.9, 0, 0.9],
    { clamp: true }
  );

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;

    const targetHoverScale = isHoveredRef.current ? 0.25 : 1;
    hoverScaleRef.current += (targetHoverScale - hoverScaleRef.current) * 0.08;

    const clampedDelta = Math.min(delta, 50);
    let moveBy =
      directionFactor.current *
      baseVelocity *
      hoverScaleRef.current *
      (clampedDelta / 1000);

    const vf = velocityFactor.get();
    if (vf < -0.05) {
      directionFactor.current = -1;
    } else if (vf > 0.05) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.abs(vf);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const renderTrack = (copyIndex: number) => (
    <div
      key={copyIndex}
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
      aria-hidden={copyIndex > 0}
    >
      {items.map((item, idx) => (
        <div
          key={`${copyIndex}-${idx}`}
          className="flex items-center gap-8 sm:gap-12"
        >
          <span className="whitespace-nowrap font-display text-lg font-extrabold tracking-[-0.03em] text-white sm:text-2xl">
            {item}
          </span>
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[#AE00FF] shadow-[0_0_14px_rgba(174,0,255,0.95)]"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative overflow-hidden border-y border-white/10 bg-[#07060B] py-5 sm:py-6"
    >
      {/* Subtle violet center ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 50%, rgba(174, 0, 255, 0.14), transparent 75%)",
        }}
      />

      {/* Left/Right edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#07060B] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#07060B] to-transparent sm:w-28"
      />

      {prefersReducedMotion ? (
        <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-6">
          {items.map((item, i) => (
            <span
              key={i}
              className="font-display text-base font-bold tracking-tight text-white"
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <motion.div
          style={{ x }}
          className="relative z-10 flex w-max will-change-transform"
        >
          {renderTrack(0)}
          {renderTrack(1)}
        </motion.div>
      )}
    </div>
  );
}
