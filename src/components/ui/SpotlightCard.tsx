"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  variant?: "light" | "dark";
}

export function SpotlightCard({
  children,
  className = "",
  enableTilt = true,
  variant = "light",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const tiltSpring = { stiffness: 260, damping: 24, mass: 0.4 };
  const rotateX = useSpring(0, tiltSpring);
  const rotateY = useSpring(0, tiltSpring);

  const spotlightBg = useMotionTemplate`radial-gradient(440px circle at ${mouseX}px ${mouseY}px, ${
    variant === "dark" ? "rgba(174, 0, 255, 0.18)" : "rgba(174, 0, 255, 0.11)"
  }, transparent 70%)`;

  const borderGlow = useMotionTemplate`radial-gradient(290px circle at ${mouseX}px ${mouseY}px, rgba(174, 0, 255, ${
    variant === "dark" ? "0.75" : "0.52"
  }), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    mouseX.set(localX);
    mouseY.set(localY);

    if (enableTilt && !prefersReducedMotion) {
      const percentX = (localX / rect.width - 0.5) * 2;
      const percentY = (localY / rect.height - 0.5) * 2;
      rotateY.set(percentX * 3.5);
      rotateX.set(-percentY * 3.5);
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  const surfaceClasses =
    variant === "dark"
      ? "border-white/10 bg-[#110E19] hover:border-[#AE00FF]/45 hover:shadow-[0_24px_48px_-20px_rgba(174,0,255,0.28)]"
      : "border-[#EAE2F0] bg-white hover:border-[#AE00FF]/35 hover:shadow-[0_24px_48px_-20px_rgba(174,0,255,0.16)]";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion || !enableTilt
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
      }
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl border transition-shadow duration-300 ${surfaceClasses} ${className}`}
    >
      {/* Border lighting halo tracking cursor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: borderGlow,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1.5px",
        }}
      />

      {/* Surface ambient violet spotlight */}
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
        style={{ background: spotlightBg }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
