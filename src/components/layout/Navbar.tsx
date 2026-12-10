"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useSafeReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMobileOpen(false), 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto flex w-full max-w-6xl items-center justify-between rounded-full border border-[#EAE2F0]/95 bg-white/85 px-3.5 py-2 shadow-[0_12px_36px_-16px_rgba(174,0,255,0.18)] backdrop-blur-xl sm:px-5"
        >
          {/* Brand Logo from public/Logo/logo.png */}
          <TransitionLink
            href="/"
            className="group flex items-center gap-2.5 rounded-full py-0.5 pl-1 pr-2 transition-transform duration-200 hover:scale-[1.02]"
            aria-label={`${portfolioData.personal.name} Home`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portfolioData.personal.logoUrl}
              alt={portfolioData.personal.name}
              className="h-7 w-auto object-contain sm:h-8"
            />
          </TransitionLink>

          {/* Desktop Nav Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {portfolioData.navigation.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "text-white"
                        : "text-[#2D3748] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 30 }
                        }
                        className="absolute inset-0 -z-10 rounded-full bg-[#AE00FF] shadow-[0_0_22px_rgba(174,0,255,0.48)]"
                      />
                    )}
                    {item.label}
                  </TransitionLink>
                </li>
              );
            })}
          </ul>

          {/* Right Availability Dot + Mobile Trigger */}
          <div className="flex items-center gap-2">
            {portfolioData.personal.availability.available && (
              <TransitionLink
                href="/contact"
                className="group hidden items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3.5 py-1.5 text-xs font-medium text-[#0A0A0A] transition-all duration-300 hover:border-[#AE00FF]/45 hover:bg-white hover:shadow-[0_0_20px_rgba(174,0,255,0.22)] sm:inline-flex"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#AE00FF] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#AE00FF]" />
                </span>
                <span className="font-mono text-[11px] tracking-tight text-[#7A00B8]">
                  {portfolioData.personal.availability.label}
                </span>
              </TransitionLink>
            )}

            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE2F0] bg-[#FAF7FC] text-[#0A0A0A] transition-colors hover:border-[#AE00FF]/50 hover:bg-white md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Animated Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: "-4%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: "0%" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: "-4%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-white/95 px-6 pb-10 pt-28 backdrop-blur-2xl md:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full opacity-45 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(174,0,255,0.28) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 flex flex-col gap-2">
              <span className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#7A00B8]">
                Navigation
              </span>
              {portfolioData.navigation.map((item, idx) => {
                const active = isRouteActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.05 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TransitionLink
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between border-b border-[#EAE2F0] py-4 font-display text-3xl font-extrabold tracking-[-0.04em] transition-colors ${
                        active
                          ? "text-[#AE00FF]"
                          : "text-[#0A0A0A] hover:text-[#7A00B8]"
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-medium text-[#7A00B8]">
                          0{idx + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-6 w-6 text-[#AE00FF]" />
                    </TransitionLink>
                  </motion.div>
                );
              })}
            </div>

            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3.5 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#AE00FF] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#AE00FF]" />
                </span>
                <span className="font-mono text-xs text-[#7A00B8]">
                  {portfolioData.personal.availability.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                {portfolioData.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-wider text-[#2D3748] hover:text-[#AE00FF]"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
