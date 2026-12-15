"use client";

import React from "react";
import Image from "next/image";
import { ImagePlus } from "lucide-react";

interface ImagePlaceholderProps {
  imageUrl?: string | null;
  alt: string;
  label: string;
  dimensions?: string;
  aspectClassName?: string;
  badgeText?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ImagePlaceholder({
  imageUrl,
  alt,
  label,
  dimensions = "1280×960",
  aspectClassName = "aspect-[16/10]",
  badgeText,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 94vw, (max-width: 1200px) 48vw, 560px",
}: ImagePlaceholderProps) {
  if (imageUrl) {
    return (
      <div
        className={`group/img relative w-full overflow-hidden rounded-xl border border-[#EAE2F0] bg-[#FAF7FC] ${aspectClassName} ${className}`}
      >
        <Image
          src={imageUrl}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? "eager" : "lazy"}
          className="object-cover transition-transform duration-700 ease-out group-hover/img:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#AE00FF]/18 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/img:opacity-100"
        />
      </div>
    );
  }

  return (
    <div
      className={`group/ph relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#EAE2F0] bg-[#FAF7FC] p-6 text-center transition-colors duration-300 group-hover:border-[#AE00FF]/35 ${aspectClassName} ${className}`}
    >
      {/* Subtle architectural dot matrix */}
      <div
        aria-hidden="true"
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-95"
      />

      {/* Soft ambient #AE00FF backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(174, 0, 255, 0.14), transparent 65%)",
        }}
      />

      {/* Four Violet Architectural Corner Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 border-l-2 border-t-2 border-[#AE00FF]/65 transition-all duration-300 group-hover:left-3 group-hover:top-3 group-hover:border-[#AE00FF]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 border-r-2 border-t-2 border-[#AE00FF]/65 transition-all duration-300 group-hover:right-3 group-hover:top-3 group-hover:border-[#AE00FF]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 border-b-2 border-l-2 border-[#AE00FF]/65 transition-all duration-300 group-hover:bottom-3 group-hover:left-3 group-hover:border-[#AE00FF]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 border-b-2 border-r-2 border-[#AE00FF]/65 transition-all duration-300 group-hover:bottom-3 group-hover:right-3 group-hover:border-[#AE00FF]"
      />

      {badgeText && (
        <span className="absolute left-6 top-5 rounded-full border border-[#EAE2F0] bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#7A00B8] backdrop-blur-sm">
          {badgeText}
        </span>
      )}

      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#EAE2F0] bg-white text-[#AE00FF] shadow-sm transition-all duration-300 group-hover:border-[#AE00FF]/50 group-hover:shadow-[0_0_24px_rgba(174,0,255,0.28)]">
          <ImagePlus className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <div className="space-y-1">
          <p className="font-mono text-xs font-medium tracking-tight text-[#0A0A0A] sm:text-[13px]">
            {label}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7A00B8]">
            Slot Ready · {dimensions}
          </p>
        </div>
      </div>
    </div>
  );
}
