"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import {
  isAnalyticsEnabledForEnvironment,
  openAnalyticsPreferences,
  trackEvent,
} from "@/lib/analytics";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [showAnalyticsPrefs, setShowAnalyticsPrefs] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setShowAnalyticsPrefs(isAnalyticsEnabledForEnvironment());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ctaRef.current || !spotRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotRef.current.style.background = `radial-gradient(560px circle at ${x}px ${y}px, rgba(174, 0, 255, 0.22), transparent 68%)`;
  };

  return (
    <footer className="relative mt-6 border-t border-[#EAE2F0] bg-white pt-10 pb-10 sm:mt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Premium Obsidian Dark Footer CTA Card */}
        <div
          ref={ctaRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#07060B] px-6 py-10 text-white shadow-[0_32px_70px_-28px_rgba(7,6,11,0.55)] transition-colors duration-300 hover:border-[#AE00FF]/45 sm:px-10 sm:py-14 lg:px-12"
        >
          {/* Dark Grid Backdrop */}
          <div
            aria-hidden="true"
            className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-75"
          />

          {/* Ambient #AE00FF corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-80 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(174, 0, 255, 0.28) 0%, transparent 70%)",
            }}
          />

          {/* Interactive cursor-tracking spotlight */}
          <div
            ref={spotRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-10">
            <div className="min-w-0 max-w-xl flex-1">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#AE00FF] opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#AE00FF]" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E5B8FF]">
                  {portfolioData.personal.availability.label}
                </span>
              </div>

              <h2 className="bg-gradient-to-r from-white via-[#B8B0CA] to-[#AE00FF] bg-clip-text font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.03em] text-transparent sm:text-4xl lg:text-[3rem]">
                Let&apos;s build something unforgettable.
              </h2>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#B8B2C8]">
                Have an ambitious product, brand flagship, or interactive
                experience in mind? Let&apos;s turn it into fast, tactile reality.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:flex-col lg:items-end">
              <MagneticButton
                href="/contact"
                size="lg"
                onClick={() =>
                  trackEvent("consultation_click", {
                    cta_label: "footer_start_project",
                    location: "footer_cta",
                  })
                }
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                onClick={() =>
                  trackEvent("email_click", {
                    location: "footer_cta",
                    method: "mailto",
                  })
                }
                className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 font-mono text-xs text-white transition-colors hover:border-[#AE00FF]/65 hover:bg-[#AE00FF]/15"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#D966FF]" />
                <span className="truncate">{portfolioData.personal.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Navigation, Local NAP & Social Row */}
        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-[#EAE2F0] pt-8 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-2">
            <Image
              src={portfolioData.personal.logoUrl}
              alt={portfolioData.personal.name}
              width={360}
              height={120}
              loading="lazy"
              className="h-6 w-auto self-start object-contain"
            />
            <span className="font-mono text-xs text-[#2D3748]/85">
              {portfolioData.personal.role} · Founder, Zaynlo Advertising Agency
            </span>
            <address className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs not-italic text-[#2D3748]/80">
              <span className="inline-flex min-h-[44px] items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                {portfolioData.personal.location}
              </span>
              <a
                href={`tel:${portfolioData.personal.phone.replace(/\s+/g, "")}`}
                onClick={() => trackEvent("phone_click", { location: "footer" })}
                className="inline-flex min-h-[44px] items-center gap-1.5 py-2 transition-colors hover:text-[#7A00B8]"
              >
                <Phone className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                {portfolioData.personal.phone}
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                onClick={() =>
                  trackEvent("email_click", {
                    location: "footer",
                    method: "mailto",
                  })
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 py-2 transition-colors hover:text-[#7A00B8]"
              >
                <Mail className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                {portfolioData.personal.email}
              </a>
            </address>
            <p className="font-mono text-[11px] text-[#2D3748]/70">
              Serving Pattambi, Perinthalmanna, Malappuram, Palakkad, Kerala, India &amp; Remote Worldwide · © {new Date().getFullYear()} {portfolioData.personal.name}
              {showAnalyticsPrefs && (
                <>
                  {" · "}
                  <button
                    type="button"
                    onClick={openAnalyticsPreferences}
                    className="underline decoration-[#AE00FF]/50 underline-offset-2 hover:text-[#7A00B8]"
                  >
                    Analytics Preferences
                  </button>
                </>
              )}
            </p>
          </div>

          <div className="flex flex-col gap-2 lg:items-end">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-4">
              {portfolioData.navigation.map((item) => (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-sm font-medium text-[#2D3748] transition-colors hover:text-[#AE00FF]"
                >
                  {item.label}
                </TransitionLink>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {portfolioData.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 px-2.5 font-mono text-xs text-[#7A00B8] transition-colors hover:text-[#AE00FF]"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#2D3748]/80">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#2D3748]/85">
                Locations:
              </span>
              <TransitionLink
                href="/locations"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1.5 font-medium hover:text-[#7A00B8]"
              >
                All
              </TransitionLink>
              <TransitionLink
                href="/locations/pattambi"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1.5 font-medium hover:text-[#7A00B8]"
              >
                Pattambi
              </TransitionLink>
              <TransitionLink
                href="/locations/malappuram"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1.5 font-medium hover:text-[#7A00B8]"
              >
                Malappuram
              </TransitionLink>
              <TransitionLink
                href="/locations/palakkad"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1.5 font-medium hover:text-[#7A00B8]"
              >
                Palakkad
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
