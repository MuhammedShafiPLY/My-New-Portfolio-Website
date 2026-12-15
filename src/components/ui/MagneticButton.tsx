"use client";

import React, { useRef, useState } from "react";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "dark-outline" | "ghost";
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
  "aria-label"?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || disabled || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const tx = (e.clientX - centerX) * 0.22;
    const ty = (e.clientY - centerY) * 0.22;
    ref.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (ref.current) {
      ref.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const sizeClasses =
    size === "lg" ? "min-h-[44px] px-7 py-4 text-sm sm:text-base" : "min-h-[44px] px-5 py-3 text-sm";

  const variantClasses = {
    primary:
      "bg-[#AE00FF] text-white border border-[#AE00FF] hover:bg-[#9500DC] shadow-[0_10px_28px_-8px_rgba(174,0,255,0.52)] hover:shadow-[0_14px_36px_-6px_rgba(174,0,255,0.68)]",
    secondary:
      "bg-white text-[#0A0A0A] border border-[#EAE2F0] hover:border-[#AE00FF]/55 hover:bg-[#FAF7FC] shadow-sm hover:shadow-[0_12px_28px_-10px_rgba(174,0,255,0.22)]",
    "dark-outline":
      "bg-white/5 text-white border border-white/15 hover:border-[#AE00FF]/70 hover:bg-[#AE00FF]/15 shadow-[0_8px_24px_-12px_rgba(174,0,255,0.35)]",
    ghost:
      "bg-transparent text-[#0A0A0A] border border-transparent hover:border-[#EAE2F0] hover:bg-[#FAF7FC]",
  }[variant];

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            variant === "primary"
              ? "radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.28), transparent 72%)"
              : "radial-gradient(circle at 50% 50%, rgba(174, 0, 255, 0.16), transparent 72%)",
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </>
  );

  const sharedClasses = `group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE00FF] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${sizeClasses} ${variantClasses} ${className}`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="inline-block transition-transform duration-200 ease-out"
    >
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClick}
            className={sharedClasses}
            aria-label={ariaLabel}
          >
            {innerContent}
          </a>
        ) : (
          <TransitionLink
            href={href}
            onClick={onClick}
            className={sharedClasses}
            aria-label={ariaLabel}
          >
            {innerContent}
          </TransitionLink>
        )
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          suppressHydrationWarning
          className={sharedClasses}
          aria-label={ariaLabel}
        >
          {innerContent}
        </button>
      )}
    </div>
  );
}
