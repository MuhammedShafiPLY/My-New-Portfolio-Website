"use client";

import React, { useRef, useState } from "react";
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
  const borderRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || prefersReducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    if (borderRef.current) {
      borderRef.current.style.background = `radial-gradient(290px circle at ${localX}px ${localY}px, rgba(174, 0, 255, ${
        variant === "dark" ? "0.75" : "0.52"
      }), transparent 70%)`;
    }
    if (spotRef.current) {
      spotRef.current.style.background = `radial-gradient(440px circle at ${localX}px ${localY}px, ${
        variant === "dark" ? "rgba(174, 0, 255, 0.18)" : "rgba(174, 0, 255, 0.11)"
      }, transparent 70%)`;
    }

    if (enableTilt) {
      const percentX = (localX / rect.width - 0.5) * 2;
      const percentY = (localY / rect.height - 0.5) * 2;
      cardRef.current.style.transform = `perspective(1000px) rotateX(${(
        -percentY * 3.5
      ).toFixed(2)}deg) rotateY(${(percentX * 3.5).toFixed(2)}deg) translate3d(0, -4px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (cardRef.current && enableTilt && !prefersReducedMotion) {
      cardRef.current.style.transform = "";
    }
  };

  const surfaceClasses =
    variant === "dark"
      ? "border-white/10 bg-[#110E19] hover:border-[#AE00FF]/45 hover:shadow-[0_24px_48px_-20px_rgba(174,0,255,0.28)]"
      : "border-[#EAE2F0] bg-white hover:border-[#AE00FF]/35 hover:shadow-[0_24px_48px_-20px_rgba(174,0,255,0.16)]";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ease-out ${
        prefersReducedMotion ? "" : "hover:-translate-y-1"
      } ${surfaceClasses} ${className}`}
    >
      {/* Border lighting halo tracking cursor */}
      <div
        ref={borderRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1.5px",
        }}
      />

      {/* Surface ambient violet spotlight */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
