"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Copy,
  Globe,
  Mail,
  MapPin,
  Paintbrush,
  Phone,
  Quote,
  Search,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { locationLandingPages } from "@/data/locationLandingPages";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import { trackEvent } from "@/lib/analytics";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  MaskedLines,
  RevealFade,
  ScrollHairline,
  SectionHeader,
} from "@/components/ui/MaskedReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const SkillsShowcase = dynamic(() =>
  import("@/components/ui/SkillsShowcase").then((m) => m.SkillsShowcase)
);
const HorizontalProjectsSection = dynamic(() =>
  import("@/components/ui/HorizontalProjectsSection").then(
    (m) => m.HorizontalProjectsSection
  )
);
const KineticMarquee = dynamic(() =>
  import("@/components/ui/KineticMarquee").then((m) => m.KineticMarquee)
);
const DarkMotionBackdrop = dynamic(() =>
  import("@/components/ui/MotionGraphics").then((m) => m.DarkMotionBackdrop)
);

const serviceIconMap = {
  Code2,
  Globe,
  Paintbrush,
  Smartphone,
  Search,
  Server,
};

const whyIconMap = {
  Zap,
  Sparkles,
  Smartphone,
  ShieldCheck,
};

export function HomeClient() {
  const prefersReducedMotion = useSafeReducedMotion();

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    portfolioData.faqs[0]?.id ?? null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Short-form Get in Touch state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [quickWebsite, setQuickWebsite] = useState("");
  const [isSendingQuick, setIsSendingQuick] = useState(false);
  const [quickError, setQuickError] = useState<string | null>(null);
  const quickFormStartedRef = useRef(false);

  const handleQuickFormStart = () => {
    if (quickFormStartedRef.current) return;
    quickFormStartedRef.current = true;
    trackEvent("form_start", { form_id: "home_quick_form" });
  };
  const [quickHandoff, setQuickHandoff] = useState<{
    delivered: boolean;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const whatsappDigits = portfolioData.personal.phone.replace(/\D/g, "");
  const directWhatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello ${portfolioData.personal.firstName}, I'd like to discuss a website project.`
  )}`;

  const featuredProjects = portfolioData.projects.filter((p) => p.featured);
  const threeBlogs = portfolioData.blogs.slice(0, 3);

  const handleCopyEmail = async () => {
    trackEvent("email_click", {
      location: "home_quick_contact",
      method: "copy",
    });
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
    } catch {
      // Fallback toast still confirms action
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !messageValid()) {
      return;
    }

    setIsSendingQuick(true);
    setQuickError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          projectType: "Home Quick Inquiry",
          message: contactMessage,
          website: quickWebsite,
          source: "home-section",
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        mode?: string;
        whatsappUrl?: string;
        mailtoUrl?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        trackEvent("contact_form_error", {
          form_id: "home_quick_form",
          status: response.status,
        });
        setQuickError(payload.error || "Please verify your details.");
        return;
      }

      const confirmedDelivery = Boolean(payload.delivered);
      if (confirmedDelivery) {
        trackEvent("generate_lead", {
          form_id: "home_quick_form",
          project_type: "Home Quick Inquiry",
          delivery_mode: payload.mode || "server",
        });
      } else {
        trackEvent("inquiry_handoff_prepared", {
          form_id: "home_quick_form",
          project_type: "Home Quick Inquiry",
        });
      }

      setQuickHandoff({
        delivered: confirmedDelivery,
        whatsappUrl: payload.whatsappUrl || directWhatsappUrl,
        mailtoUrl:
          payload.mailtoUrl || `mailto:${portfolioData.personal.email}`,
      });
    } catch {
      trackEvent("contact_form_error", {
        form_id: "home_quick_form",
        status: "network_error",
      });
      setQuickError("Unable to prepare message right now. Use WhatsApp or email directly.");
    } finally {
      setIsSendingQuick(false);
    }
  };

  function messageValid() {
    return contactMessage.trim().length > 0;
  }

  return (
    <div className="relative overflow-x-clip">
      {/* =====================================================================
          HOME BANNER
      ===================================================================== */}
      <section
        id="home"
        className="relative flex min-h-screen items-start pb-12 pt-28 sm:pb-14 sm:pt-32 lg:items-center lg:pt-28"
      >
        <div
          aria-hidden="true"
          className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]"
        />

        {/* Composited CSS Ambient Orb (Zero Hero JS Execution) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-14 h-[380px] w-[380px] -translate-x-1/2 rounded-full blur-3xl sm:h-[520px] sm:w-[520px] ${
            prefersReducedMotion ? "opacity-55" : "animate-hero-orb"
          }`}
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(174, 0, 255, 0.20) 0%, rgba(122, 0, 184, 0.08) 48%, transparent 72%)",
            }}
          />
        </div>

        {/* Composited Orbital Wireframe (Desktop only, zero JS) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 320"
          className={`pointer-events-none absolute right-[6%] top-24 hidden h-60 w-60 opacity-35 lg:block ${
            prefersReducedMotion ? "" : "animate-slow-spin"
          }`}
        >
          <circle
            cx="160"
            cy="160"
            r="148"
            fill="none"
            stroke="rgba(174, 0, 255, 0.28)"
            strokeWidth="1"
            strokeDasharray="5 9"
          />
          <circle
            cx="160"
            cy="160"
            r="102"
            fill="none"
            stroke="rgba(10, 10, 10, 0.08)"
            strokeWidth="1"
          />
          <circle cx="160" cy="12" r="4" fill="#AE00FF" />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-white/95 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0A] shadow-sm backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#AE00FF] shadow-[0_0_8px_#AE00FF]" />
                  {portfolioData.personal.name}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A00B8]">
                  {portfolioData.personal.role}
                </span>
              </div>

              <MaskedLines
                as="h1"
                immediate
                className="max-w-xl"
                lines={[
                  "Designing & Building",
                  "Digital Experiences That Move.",
                ]}
                lineClassName="font-display text-[clamp(2.4rem,4.3vw,3.85rem)] font-extrabold leading-[1.05] tracking-[-0.03em] bg-gradient-to-r from-[#0A0A0A] via-[#2F1547] to-[#AE00FF] bg-clip-text text-transparent"
              />

              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#2D3748] sm:text-lg">
                {portfolioData.personal.heroSubheading}
              </p>
            </div>

            {/* 110-degree opened laptop mockup rendered immediately for optimal LCP */}
            <div className="flex flex-col items-center lg:col-span-6 lg:items-end">
              <div className="relative mb-6 w-full max-w-[490px]">
                <div className="animate-hero-float">
                  <Image
                    src="/images/hero-laptop.webp"
                    alt="Portfolio website mockup displayed on a 110-degree opened laptop"
                    width={916}
                    height={663}
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 490px, 490px"
                    className="h-auto w-full select-none object-contain drop-shadow-[0_22px_26px_rgba(10,10,10,0.18)]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-end">
                <MagneticButton
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("projects");
                  }}
                  size="lg"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>
                <MagneticButton
                  href="#get-in-touch"
                  onClick={(e) => {
                    e.preventDefault();
                    trackEvent("consultation_click", {
                      cta_label: "hero_get_in_touch",
                      location: "home_hero",
                    });
                    scrollToSection("get-in-touch");
                  }}
                  variant="secondary"
                  size="lg"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="h-4 w-4 text-[#AE00FF]" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ABOUT ME (Short Form)
      ===================================================================== */}
      <section
        id="about"
        className="border-t border-[#EAE2F0] bg-[#FAF7FC]/65 py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <RevealFade y={12}>
              <div className="mb-2 inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#AE00FF] shadow-[0_0_8px_#AE00FF]" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
                  About Me
                </span>
              </div>
            </RevealFade>

            <MaskedLines
              as="h2"
              lines={["Turning bold ideas into clean, fast web products."]}
              lineClassName="font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[2.9rem] bg-gradient-to-r from-[#0A0A0A] via-[#2F1547] to-[#AE00FF] bg-clip-text text-transparent"
            />

            <RevealFade delay={0.1} y={14}>
              <p className="mt-2.5 text-base leading-relaxed text-[#2D3748] sm:text-lg">
                {portfolioData.personal.shortBio}
              </p>
            </RevealFade>

            <RevealFade delay={0.16} y={14}>
              <p className="mt-2 text-sm leading-relaxed text-[#2D3748]/85 sm:text-base">
                {portfolioData.personal.extendedBio[0]}
              </p>
            </RevealFade>

            <RevealFade delay={0.22} y={14}>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <MagneticButton href="/about" variant="secondary" size="md">
                  <span>More About Me</span>
                  <ArrowUpRight className="h-4 w-4 text-[#AE00FF]" />
                </MagneticButton>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#2D3748]">
                  <MapPin className="h-3.5 w-3.5 text-[#AE00FF]" />
                  {portfolioData.personal.location}
                </span>
              </div>
            </RevealFade>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[340px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full opacity-55 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 55%, rgba(174, 0, 255, 0.22), transparent 70%)",
                }}
              />
              {portfolioData.personal.portrait.imageUrl ? (
                <Image
                  src={portfolioData.personal.portrait.imageUrl}
                  alt={`${portfolioData.personal.name} — Full Stack Web Developer and Trainer in Kerala`}
                  width={720}
                  height={960}
                  loading="lazy"
                  sizes="(max-width: 1024px) 85vw, 340px"
                  className="relative z-10 h-auto w-full select-none object-contain drop-shadow-[0_22px_28px_rgba(10,10,10,0.22)] transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              ) : (
                <ImagePlaceholder
                  imageUrl={portfolioData.personal.portrait.imageUrl}
                  alt={portfolioData.personal.name}
                  label={portfolioData.personal.portrait.placeholderLabel}
                  dimensions={portfolioData.personal.portrait.dimensions}
                  aspectClassName="aspect-[3/4]"
                  className="relative z-10 bg-white shadow-sm"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          STATS COUNT (Scroll-Triggered Animated Counters)
      ===================================================================== */}
      <section
        id="stats"
        aria-label="Key Statistics"
        className="border-t border-[#EAE2F0] bg-white py-10 sm:py-12"
      >
        <h2 className="sr-only">Key Statistics &amp; Milestones</h2>
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {portfolioData.personal.stats.map((stat, idx) => (
              <RevealFade key={stat.label} delay={idx * 0.07} y={14}>
                <div className="rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/75 p-5 transition-all duration-300 hover:border-[#AE00FF]/40 hover:bg-white hover:shadow-[0_14px_32px_-16px_rgba(174,0,255,0.2)] sm:p-6">
                  <div className="inline-block bg-gradient-to-r from-[#0A0A0A] via-[#3A0066] to-[#AE00FF] bg-clip-text font-display text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                    <AnimatedCounter
                      value={stat.numeric}
                      suffix={stat.suffix}
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-[#7A00B8]">
                    {stat.label}
                  </p>
                </div>
              </RevealFade>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SKILLS (Set Exactly As In Reference Image)
      ===================================================================== */}
      <SkillsShowcase
        title={portfolioData.skillToolsHeader.title}
        subtitle={portfolioData.skillToolsHeader.subtitle}
        tools={portfolioData.skillTools}
      />

      {/* =====================================================================
          SERVICES (Top 3 — Matching Reference Card Layout)
      ===================================================================== */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <SectionHeader
          eyebrow="Services"
          title="Focused craft from concept to launch."
          description="Core web development, WordPress, and UI/UX implementation services tailored for modern brands."
          rightSlot={
            <MagneticButton
              href="/services"
              variant="secondary"
              size="md"
              onClick={() =>
                trackEvent("service_enquiry", {
                  service_id: "all",
                  location: "home_services_header",
                })
              }
            >
              <span>Explore All Services</span>
              <ArrowUpRight className="h-4 w-4 text-[#AE00FF]" />
            </MagneticButton>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {portfolioData.services.slice(0, 3).map((service, idx) => {
            const Icon = serviceIconMap[service.iconName];
            const serviceHref =
              service.id === "service-01"
                ? "/services/full-stack-development"
                : service.id === "service-02"
                  ? "/services/wordpress-development"
                  : `/services#${service.id}`;
            return (
              <RevealFade key={service.id} delay={idx * 0.08}>
                <TransitionLink
                  href={serviceHref}
                  onClick={() =>
                    trackEvent("service_enquiry", {
                      service_id: service.id,
                      location: "home_services_card",
                    })
                  }
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1E1B29] bg-[#0B0B10] p-6 text-white shadow-[0_18px_40px_-22px_rgba(7,6,11,0.55)] transition-all duration-300 hover:-translate-y-1 hover:border-[#AE00FF]/45 sm:p-7"
                >
                  {/* Soft ambient glow blob on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-25 blur-2xl transition-opacity duration-500 group-hover:opacity-55"
                    style={{ background: service.accentGlow }}
                  />

                  <div className="relative z-10">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.accentGradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                    >
                      {service.iconName === "Globe" ? (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-6 w-6 fill-current"
                          aria-hidden="true"
                        >
                          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-8.2 10c0-1.15.24-2.25.67-3.25l3.7 10.13A8.21 8.21 0 0 1 3.8 12Zm8.2 8.2c-.8 0-1.57-.12-2.3-.33l2.44-7.09 2.5 6.86c.02.04.04.07.06.1a8.18 8.18 0 0 1-2.7.46Zm1.13-12.04c.49-.03.93-.08.93-.08.44-.05.39-.7-.05-.67 0 0-1.32.1-2.17.1-.8 0-2.15-.1-2.15-.1-.44-.03-.49.64-.05.67 0 0 .41.05.85.08l1.27 3.47-1.78 5.34-2.96-8.81c.49-.03.93-.08.93-.08.44-.05.39-.7-.05-.67 0 0-1.32.1-2.17.1-.15 0-.33 0-.52-.01A8.2 8.2 0 0 1 12 3.8c2.14 0 4.08.82 5.54 2.16h-.07c-.8 0-1.37.7-1.37 1.45 0 .67.39 1.24.8 1.91.31.54.67 1.24.67 2.25 0 .7-.27 1.51-.62 2.64l-.81 2.71-2.91-8.66Zm4.21 10.75 2.51-7.26c.47-1.18.63-2.12.63-2.96 0-.3-.02-.59-.06-.85A8.2 8.2 0 0 1 17.34 18.9Z" />
                        </svg>
                      ) : (
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      )}
                    </div>

                    <h3 className="mt-6 font-display text-xl font-extrabold tracking-[-0.02em] text-white transition-colors group-hover:text-[#D966FF]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#B8B2C8]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="relative z-10 mt-7 flex items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#0A0A0A]">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                </TransitionLink>
              </RevealFade>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
            Specialist Guides:
          </span>
          {serviceLandingPages.map((landing) => (
            <TransitionLink
              key={landing.slug}
              href={`/services/${landing.slug}`}
              onClick={() =>
                trackEvent("service_enquiry", {
                  service_id: landing.slug,
                  location: "home_specialist_pills",
                })
              }
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3.5 py-1.5 font-mono text-xs text-[#2D3748] transition-colors hover:border-[#AE00FF]/45 hover:bg-white hover:text-[#7A00B8]"
            >
              {landing.shortLabel}
            </TransitionLink>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2D3748]/75">
            Kerala Locations:
          </span>
          {locationLandingPages.map((loc) => (
            <TransitionLink
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#EAE2F0] bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-xs text-[#2D3748] transition-colors hover:border-[#AE00FF]/45 hover:text-[#7A00B8]"
            >
              {loc.locationName}
            </TransitionLink>
          ))}
          <TransitionLink
            href="/locations"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#DFD2EE] bg-[#FAF7FC] px-3.5 py-1.5 font-mono text-xs font-medium text-[#7A00B8] transition-colors hover:border-[#AE00FF]"
          >
            All Kerala Areas
          </TransitionLink>
        </div>
      </section>

      {/* =====================================================================
          WHY CHOOSE US (Short Form)
      ===================================================================== */}
      <section
        id="why-choose-us"
        className="border-y border-[#EAE2F0] bg-[#FAF7FC] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Built for speed, clarity, and lasting impact."
            description="Every site combines sharp visual hierarchy with reliable front-end engineering."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioData.whyChooseUs.map((item, idx) => {
              const Icon = whyIconMap[item.iconName];
              return (
                <RevealFade key={item.id} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-[#EAE2F0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#AE00FF]/40 hover:shadow-[0_18px_38px_-18px_rgba(174,0,255,0.2)]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#AE00FF]/10 text-[#AE00FF]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight text-[#0A0A0A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                      {item.description}
                    </p>
                  </div>
                </RevealFade>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PROJECTS (Sticky Horizontal Scroll -> Resumes Vertical Scroll)
      ===================================================================== */}
      <HorizontalProjectsSection projects={featuredProjects} />

      {/* =====================================================================
          CLIENTS (Kinetic Scroll Strip)
      ===================================================================== */}
      <section
        id="clients"
        aria-label="Clients and Partners"
        className="border-t border-[#EAE2F0] pt-10 sm:pt-12"
      >
        <h2 className="sr-only">Clients &amp; Collaborations</h2>
        <div className="mx-auto max-w-6xl px-5 pb-4 sm:px-8">
          <RevealFade y={10}>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#AE00FF]" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
                Clients & Collaborations
              </span>
            </div>
          </RevealFade>
        </div>
        <KineticMarquee
          items={portfolioData.clients}
          ariaLabel="Clients and collaborations marquee"
          baseVelocity={-1.6}
        />
      </section>

      {/* =====================================================================
          BLOGS (Three Short-Form Articles)
      ===================================================================== */}
      <section id="blogs" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <SectionHeader
          eyebrow="Blogs"
          title="Three quick reads on design & code."
          description="Short notes on motion choreography, UI structure, and front-end craft."
          rightSlot={
            <MagneticButton
              href="/blog"
              variant="secondary"
              size="md"
              onClick={() =>
                trackEvent("blog_cta_click", {
                  post_slug: "all",
                  location: "home_blogs_header",
                })
              }
            >
              <span>View All Articles</span>
              <ArrowUpRight className="h-4 w-4 text-[#AE00FF]" />
            </MagneticButton>
          }
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {threeBlogs.map((post, idx) => (
            <RevealFade key={post.id} delay={idx * 0.08}>
              <SpotlightCard className="h-full">
                <article className="relative flex h-full w-full flex-col justify-between p-6 text-left">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#2D3748]/70">
                        <Clock className="h-3 w-3 text-[#AE00FF]" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-extrabold leading-snug tracking-[-0.02em] text-[#0A0A0A] transition-colors group-hover:text-[#7A00B8]">
                      {post.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#2D3748]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EAE2F0] pt-4 font-mono text-xs text-[#7A00B8]">
                    <time
                      dateTime={post.publishedAt}
                      className="inline-flex items-center gap-1.5 text-[#2D3748]/75"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                      {post.date}
                    </time>
                    <TransitionLink
                      href={`/blog/${post.slug}`}
                      aria-label={`Read article: ${post.title}`}
                      onClick={() =>
                        trackEvent("blog_cta_click", {
                          post_slug: post.slug,
                          location: "home_blog_card",
                        })
                      }
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-md font-medium text-[#7A00B8] after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE00FF] focus-visible:ring-offset-2"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </TransitionLink>
                  </div>
                </article>
              </SpotlightCard>
            </RevealFade>
          ))}
        </div>
      </section>

      {/* =====================================================================
          FAQ (Short-Form Interactive Accordion)
      ===================================================================== */}
      <section
        id="faq"
        className="border-y border-[#EAE2F0] bg-[#FAF7FC] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="FAQ"
            title="Common questions, clear answers."
          />

          <div className="divide-y divide-[#EAE2F0] rounded-2xl border border-[#EAE2F0] bg-white">
            {portfolioData.faqs.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              return (
                <RevealFade key={item.id} delay={idx * 0.04} y={10}>
                  <div>
                    <h3 className="m-0">
                      <button
                        type="button"
                        suppressHydrationWarning
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        id={`faq-trigger-${item.id}`}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FAF7FC]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#AE00FF]"
                      >
                        <span className="font-display text-base font-bold tracking-tight text-[#0A0A0A] sm:text-lg">
                          {item.question}
                        </span>
                        <m.span
                          aria-hidden="true"
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-[#AE00FF] bg-[#AE00FF] text-white"
                              : "border-[#EAE2F0] bg-[#FAF7FC] text-[#0A0A0A]"
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </m.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          id={`faq-panel-${item.id}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${item.id}`}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: "auto", opacity: 1 }
                          }
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-sm leading-relaxed text-[#2D3748] sm:text-base">
                            {item.answer}
                          </p>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                </RevealFade>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          TESTIMONIALS (Dark Obsidian Section with Motion Backdrop)
      ===================================================================== */}
      <section
        id="testimonials"
        className="relative overflow-hidden border-b border-white/10 bg-[#07060B] py-12 text-white sm:py-16"
      >
        <DarkMotionBackdrop />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            tone="dark"
            eyebrow="Testimonials"
            title="Words from people I've worked with."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {portfolioData.testimonials.map((item, idx) => (
              <RevealFade key={item.id} delay={idx * 0.08}>
                <SpotlightCard variant="dark" className="h-full">
                  <figure className="flex h-full flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className="flex items-center gap-1 text-[#AE00FF]"
                          role="img"
                          aria-label="5 out of 5 stars"
                        >
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              aria-hidden="true"
                              className="h-3.5 w-3.5 fill-current"
                            />
                          ))}
                        </div>
                        <Quote aria-hidden="true" className="h-5 w-5 text-[#D966FF]/50" />
                      </div>

                      <blockquote className="mt-5 text-sm leading-relaxed text-[#D8D3E6] sm:text-[15px]">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>

                    <figcaption className="mt-6 border-t border-white/10 pt-4">
                      <p className="font-display text-base font-bold text-white">
                        {item.name}
                      </p>
                      <p className="font-mono text-xs text-[#D966FF]">
                        {item.role} · {item.company}
                      </p>
                    </figcaption>
                  </figure>
                </SpotlightCard>
              </RevealFade>
            ))}
          </div>

          <ScrollHairline tone="dark" className="mt-10" />
        </div>
      </section>

      {/* =====================================================================
          GET IN TOUCH (Short-Form Contact Section Above Footer)
      ===================================================================== */}
      <section
        id="get-in-touch"
        className="mx-auto max-w-6xl px-5 pt-12 pb-6 sm:px-8 sm:pt-16"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <RevealFade y={12}>
              <div className="mb-2 inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#AE00FF] shadow-[0_0_8px_#AE00FF]" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
                  Get in Touch
                </span>
              </div>
            </RevealFade>

            <MaskedLines
              as="h2"
              lines={["Have a project in mind? Let's talk."]}
              lineClassName="font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[2.9rem] bg-gradient-to-r from-[#0A0A0A] via-[#2F1547] to-[#AE00FF] bg-clip-text text-transparent"
            />

            <RevealFade delay={0.1} y={14}>
              <p className="mt-2.5 text-base leading-relaxed text-[#2D3748]">
                Send a short note about what you&apos;re building. I typically
                reply within 24 hours.
              </p>
            </RevealFade>

            <RevealFade delay={0.16} y={14}>
              <div className="mt-4 space-y-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-4 py-2.5 font-mono text-xs text-[#0A0A0A] transition-all hover:border-[#AE00FF]/50 hover:bg-white"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#AE00FF]" />
                    <span>{portfolioData.personal.email}</span>
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#7A00B8]" />
                    )}
                  </button>
                  <a
                    href={`tel:${portfolioData.personal.phone.replace(/\s+/g, "")}`}
                    onClick={() =>
                      trackEvent("phone_click", {
                        location: "home_quick_contact",
                      })
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-4 py-2.5 font-mono text-xs text-[#0A0A0A] transition-all hover:border-[#AE00FF]/50 hover:bg-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#AE00FF]" />
                    <span>{portfolioData.personal.phone}</span>
                  </a>
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_click", {
                        location: "home_quick_contact",
                        intent: "consultation",
                      })
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#AE00FF]/35 bg-[#FAF7FC] px-4 py-2.5 font-mono text-xs text-[#7A00B8] transition-all hover:border-[#AE00FF] hover:bg-white"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <p className="font-mono text-xs text-[#2D3748]/75">
                  {portfolioData.personal.location} · Serving Perinthalmanna, Malappuram, Palakkad, Kerala &amp; Remote
                </p>
              </div>
            </RevealFade>
          </div>

          <div className="lg:col-span-7">
            <RevealFade delay={0.12} y={16}>
              <div className="rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/75 p-6 sm:p-8">
                {quickHandoff ? (
                  <m.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-6 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#AE00FF] text-white shadow-[0_0_24px_rgba(174,0,255,0.45)]">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0A0A0A]">
                      {quickHandoff.delivered
                        ? "Inquiry delivered!"
                        : "Brief ready to send!"}
                    </h3>
                    <p className="mt-2 text-sm text-[#2D3748]">
                      {quickHandoff.delivered ? (
                        <>
                          Thanks, {contactName}. I&apos;ll reply to{" "}
                          <span className="font-medium text-[#7A00B8]">
                            {contactEmail}
                          </span>{" "}
                          shortly.
                        </>
                      ) : (
                        <>
                          Thanks, {contactName}. Send your brief in one click via
                          WhatsApp or your email client so it reaches me immediately.
                        </>
                      )}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={quickHandoff.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("whatsapp_click", {
                            location: "home_quick_handoff",
                            intent: "form_handoff",
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-[#AE00FF] px-4 py-2.5 font-mono text-xs font-medium text-white shadow-[0_8px_20px_-6px_rgba(174,0,255,0.5)]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={quickHandoff.mailtoUrl}
                        onClick={() =>
                          trackEvent("email_click", {
                            location: "home_quick_handoff",
                            method: "mailto",
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-white px-4 py-2.5 font-mono text-xs font-medium text-[#0A0A0A] hover:border-[#AE00FF]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                        <span>Open Email App</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => {
                        setQuickHandoff(null);
                        setContactName("");
                        setContactEmail("");
                        setContactMessage("");
                      }}
                      className="mt-5 font-mono text-xs uppercase tracking-wider text-[#AE00FF] underline-offset-4 hover:underline"
                    >
                      Edit or start new message
                    </button>
                  </m.div>
                ) : (
                  <form onSubmit={handleQuickSubmit} className="space-y-4">
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={quickWebsite}
                      onChange={(e) => setQuickWebsite(e.target.value)}
                      className="sr-only"
                    />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="home-name"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]"
                        >
                          Name
                        </label>
                        <input
                          id="home-name"
                          type="text"
                          required
                          suppressHydrationWarning
                          value={contactName}
                          onFocus={handleQuickFormStart}
                          onChange={(e) => {
                            handleQuickFormStart();
                            setContactName(e.target.value);
                          }}
                          placeholder="Your name"
                          className="min-h-[44px] w-full rounded-xl border border-[#EAE2F0] bg-white px-4 py-3 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#AE00FF]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="home-email"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]"
                        >
                          Email
                        </label>
                        <input
                          id="home-email"
                          type="email"
                          required
                          suppressHydrationWarning
                          value={contactEmail}
                          onFocus={handleQuickFormStart}
                          onChange={(e) => {
                            handleQuickFormStart();
                            setContactEmail(e.target.value);
                          }}
                          placeholder="you@example.com"
                          className="min-h-[44px] w-full rounded-xl border border-[#EAE2F0] bg-white px-4 py-3 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#AE00FF]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="home-message"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]"
                      >
                        Message
                      </label>
                      <textarea
                        id="home-message"
                        rows={3}
                        required
                        suppressHydrationWarning
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Tell me briefly about your project..."
                        className="w-full resize-none rounded-xl border border-[#EAE2F0] bg-white px-4 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#AE00FF]"
                      />
                    </div>

                    {quickError && (
                      <p role="alert" className="text-xs text-red-700">
                        {quickError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <MagneticButton
                        type="submit"
                        size="md"
                        disabled={isSendingQuick}
                      >
                        <span>
                          {isSendingQuick ? "Preparing..." : "Send Message"}
                        </span>
                        <Send className="h-4 w-4" />
                      </MagneticButton>
                      <TransitionLink
                        href="/contact"
                        onClick={() =>
                          trackEvent("consultation_click", {
                            cta_label: "home_full_contact_link",
                            location: "home_quick_form",
                          })
                        }
                        className="inline-flex min-h-[44px] items-center px-1 font-mono text-xs text-[#7A00B8] hover:text-[#AE00FF]"
                      >
                        Full Contact Page →
                      </TransitionLink>
                    </div>
                  </form>
                )}
              </div>
            </RevealFade>
          </div>
        </div>
      </section>
    </div>
  );
}
