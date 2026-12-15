"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { trackEvent } from "@/lib/analytics";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MaskedLines, RevealFade, ScrollHairline } from "@/components/ui/MaskedReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const SERVICE_AREAS = [
  "Pattambi (Primary Base)",
  "Perinthalmanna",
  "Malappuram",
  "Palakkad",
  "All of Kerala",
  "India & Remote Worldwide",
];

const CONSULTATION_STEPS = [
  {
    step: "01",
    title: "Share Goals & Scope",
    detail:
      "Send your project idea via the form, WhatsApp, or email along with reference sites or timeline goals.",
  },
  {
    step: "02",
    title: "Architecture & Plan",
    detail:
      "Within 24 hours, receive practical platform guidance (Next.js, MERN, or WordPress/WooCommerce) and a milestone estimate.",
  },
  {
    step: "03",
    title: "Design, Build & Launch",
    detail:
      "Work proceeds through responsive development, technical SEO setup, QA testing, and production deployment.",
  },
];

const CONTACT_FAQS = [
  {
    question: "Can we meet in person around Pattambi, Perinthalmanna, or Palakkad?",
    answer:
      "Yes. I am based in Pattambi, Kerala (679307) and regularly work with businesses across Perinthalmanna, Malappuram, and Palakkad, as well as remote clients across India and the GCC.",
  },
  {
    question: "What services can I hire you for?",
    answer:
      "Full Stack MERN/Next.js web applications, custom WordPress and WooCommerce storefronts, UI/UX implementation, responsive websites, REST API integration, technical SEO optimization, and practical web development training.",
  },
  {
    question: "What is the fastest way to get a project estimate?",
    answer:
      "Use the project form to format your brief or message me directly on WhatsApp (+91 790 281 7585) with your website type, required pages/features, and target timeline.",
  },
];

interface ContactSubmitState {
  delivered: boolean;
  whatsappUrl: string;
  mailtoUrl: string;
}

export function ContactClient() {
  const prefersReducedMotion = useSafeReducedMotion();

  const [copied, setCopied] = useState(false);
  const [selectedType, setSelectedType] = useState<string>(
    portfolioData.contactProjectTypes[0]
  );
  const [requestedLocation, setRequestedLocation] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("service");
    const loc = params.get("location");
    const safeLoc =
      loc && ["Pattambi", "Malappuram", "Palakkad", "Perinthalmanna"].includes(loc)
        ? loc
        : null;

    if (
      (requested && portfolioData.contactProjectTypes.includes(requested)) ||
      safeLoc
    ) {
      const id = window.setTimeout(() => {
        if (requested && portfolioData.contactProjectTypes.includes(requested)) {
          setSelectedType(requested);
        }
        if (safeLoc) {
          setRequestedLocation(safeLoc);
        }
      }, 0);
      return () => window.clearTimeout(id);
    }
  }, []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitState, setSubmitState] = useState<ContactSubmitState | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formStartedRef = useRef(false);

  const handleFormStart = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackEvent("form_start", { form_id: "contact_page" });
  };

  const whatsappDigits = portfolioData.personal.phone.replace(/\D/g, "");
  const directWhatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    requestedLocation
      ? `Hello ${portfolioData.personal.firstName}, I am enquiring from ${requestedLocation} regarding a web development project.`
      : `Hello ${portfolioData.personal.firstName}, I would like to discuss a web development project.`
  )}`;

  const handleCopyEmail = async () => {
    trackEvent("email_click", { location: "contact_direct", method: "copy" });
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          projectType: selectedType,
          message,
          website,
          source: "contact-page",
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
          form_id: "contact_page",
          status: response.status,
        });
        setSubmitError(
          payload.error || "Please check your details and try again."
        );
        return;
      }

      const confirmedDelivery = Boolean(payload.delivered);
      if (confirmedDelivery) {
        trackEvent("generate_lead", {
          form_id: "contact_page",
          project_type: selectedType,
          delivery_mode: payload.mode || "server",
        });
      } else {
        trackEvent("inquiry_handoff_prepared", {
          form_id: "contact_page",
          project_type: selectedType,
        });
      }

      setSubmitState({
        delivered: confirmedDelivery,
        whatsappUrl: payload.whatsappUrl || directWhatsappHref,
        mailtoUrl:
          payload.mailtoUrl || `mailto:${portfolioData.personal.email}`,
      });
    } catch {
      trackEvent("contact_form_error", {
        form_id: "contact_page",
        status: "network_error",
      });
      setSubmitError(
        "Network error while preparing your inquiry. Please use WhatsApp or direct email below."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
      {/* Animated Copy Toast Notification */}
      <AnimatePresence>
        {copied && (
          <m.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-[80] flex items-center gap-2.5 rounded-full border border-[#AE00FF]/50 bg-[#07060B] px-5 py-3 text-sm font-medium text-white shadow-[0_12px_32px_-8px_rgba(7,6,11,0.55),0_0_24px_rgba(174,0,255,0.45)]"
          >
            <Check className="h-4 w-4 text-[#AE00FF]" />
            <span>Email copied to clipboard</span>
          </m.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-5">
          <RevealFade y={12}>
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium text-[#7A00B8]">
                01
              </span>
              <span className="h-px w-6 bg-[#AE00FF]/45" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
                Contact
              </span>
            </div>
          </RevealFade>

          <MaskedLines
            as="h1"
            immediate
            className="max-w-md"
            lines={["Let's create", "something bold", "together."]}
            lineClassName="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl"
          />

          <h2 className="sr-only">Availability &amp; Direct Contact</h2>

          <RevealFade delay={0.16} y={16}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#2D3748] sm:text-lg">
              Work directly with Muhammed Shafi — Full Stack Web Developer,
              WordPress specialist, and Web Development Trainer based in{" "}
              <strong className="font-semibold text-[#0A0A0A]">
                Pattambi, Kerala
              </strong>
              . Inquiries are reviewed within 24 hours.
            </p>
          </RevealFade>

          {/* Dark Obsidian Availability & Location Card */}
          <RevealFade delay={0.22} y={16}>
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#07060B] p-5 text-white shadow-[0_18px_40px_-20px_rgba(174,0,255,0.35)]">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#AE00FF] opacity-80" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#AE00FF]" />
                </span>
                <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#E5B8FF]">
                  {portfolioData.personal.availability.label}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#B8B2C8]">
                {portfolioData.personal.availability.detail}
              </p>
              <p className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3 font-mono text-xs text-[#E5B8FF]">
                <MapPin className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                <span>
                  {portfolioData.personal.location} · {portfolioData.personal.timezone}
                </span>
              </p>
            </div>
          </RevealFade>

          {/* Direct WhatsApp, Email & Phone */}
          <RevealFade delay={0.28} y={16}>
            <div className="mt-6 space-y-3.5">
              <a
                href={directWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    location: "contact_direct",
                    intent: "consultation",
                  })
                }
                className="flex items-center justify-between rounded-2xl border border-[#AE00FF]/35 bg-[#FAF7FC] px-5 py-3.5 transition-all duration-200 hover:border-[#AE00FF] hover:bg-white hover:shadow-[0_12px_28px_-12px_rgba(174,0,255,0.28)]"
              >
                <span className="inline-flex items-center gap-2.5 font-mono text-sm font-medium text-[#0A0A0A]">
                  <Phone className="h-4 w-4 text-[#AE00FF]" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                  <span>Chat Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
                  Direct Email
                </span>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={handleCopyEmail}
                  className="group mt-2 flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#EAE2F0] bg-white px-5 py-4 text-left transition-all duration-300 hover:border-[#AE00FF]/50 hover:shadow-[0_12px_28px_-12px_rgba(174,0,255,0.28)]"
                >
                  <span className="min-w-0 truncate font-mono text-sm font-medium text-[#0A0A0A]">
                    {portfolioData.personal.email}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3 py-1 font-mono text-[11px] text-[#7A00B8] transition-colors group-hover:border-[#AE00FF] group-hover:bg-[#AE00FF] group-hover:text-white">
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>
              </div>

              <a
                href={`tel:${portfolioData.personal.phone.replace(/\s+/g, "")}`}
                onClick={() =>
                  trackEvent("phone_click", { location: "contact_direct" })
                }
                className="flex items-center justify-between rounded-2xl border border-[#EAE2F0] bg-white px-5 py-3.5 transition-all duration-200 hover:border-[#AE00FF]/45 hover:bg-[#FAF7FC]"
              >
                <span className="inline-flex items-center gap-2.5 font-mono text-sm font-medium text-[#0A0A0A]">
                  <Phone className="h-4 w-4 text-[#AE00FF]" />
                  {portfolioData.personal.phone}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                  Call
                </span>
              </a>
            </div>
          </RevealFade>

          {/* Service Areas Covered */}
          <RevealFade delay={0.32} y={16}>
            <div className="mt-7 rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/80 p-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
                Genuine Service Areas
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICE_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[#EAE2F0] bg-white px-3 py-1 font-mono text-[11px] text-[#2D3748]"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#EAE2F0] pt-3 text-xs">
                <TransitionLink
                  href="/locations/pattambi"
                  className="inline-flex min-h-[44px] items-center font-medium text-[#7A00B8] hover:underline"
                >
                  Pattambi Guide
                </TransitionLink>
                <span aria-hidden="true">·</span>
                <TransitionLink
                  href="/locations/malappuram"
                  className="inline-flex min-h-[44px] items-center font-medium text-[#7A00B8] hover:underline"
                >
                  Malappuram &amp; Perinthalmanna
                </TransitionLink>
                <span aria-hidden="true">·</span>
                <TransitionLink
                  href="/locations/palakkad"
                  className="inline-flex min-h-[44px] items-center font-medium text-[#7A00B8] hover:underline"
                >
                  Palakkad Guide
                </TransitionLink>
                <span aria-hidden="true">·</span>
                <TransitionLink
                  href="/locations"
                  className="inline-flex min-h-[44px] items-center font-medium text-[#7A00B8] hover:underline"
                >
                  All Locations
                </TransitionLink>
              </div>
            </div>
          </RevealFade>

          {/* Social Links */}
          <RevealFade delay={0.34} y={16}>
            <div className="mt-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
                Social Channels
              </span>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {portfolioData.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[#EAE2F0] bg-white px-4 py-3 transition-all duration-200 hover:border-[#AE00FF]/45 hover:bg-[#FAF7FC]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0A0A0A]">
                        {social.name}
                      </p>
                      <p className="truncate font-mono text-[11px] text-[#2D3748]/75">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#AE00FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </RevealFade>
        </div>

        {/* RIGHT COLUMN — Animated Contact Form */}
        <div className="lg:col-span-7">
          <h2 className="sr-only">Project Inquiry Form</h2>
          <RevealFade delay={0.18} y={22}>
            <SpotlightCard enableTilt={false} className="bg-white">
              <div className="p-6 sm:p-10">
                <AnimatePresence mode="wait">
                  {submitState ? (
                    <m.div
                      key="contact-success"
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="flex min-h-[420px] flex-col items-start justify-center"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#AE00FF] text-white shadow-[0_0_28px_rgba(174,0,255,0.5)]">
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="mt-6 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl">
                        {submitState.delivered
                          ? "Inquiry delivered."
                          : "Inquiry brief ready to send."}
                      </h3>
                      <p className="mt-3 max-w-md text-base leading-relaxed text-[#2D3748]">
                        {submitState.delivered ? (
                          <>
                            Thanks for reaching out,{" "}
                            <span className="font-medium text-[#0A0A0A]">
                              {name}
                            </span>
                            . Your brief about{" "}
                            <span className="font-mono text-xs text-[#7A00B8]">
                              {selectedType}
                            </span>{" "}
                            was sent — I&apos;ll reply to{" "}
                            <span className="font-medium text-[#0A0A0A]">
                              {email}
                            </span>{" "}
                            within 24 hours.
                          </>
                        ) : (
                          <>
                            Thanks,{" "}
                            <span className="font-medium text-[#0A0A0A]">
                              {name}
                            </span>
                            . Your{" "}
                            <span className="font-mono text-xs text-[#7A00B8]">
                              {selectedType}
                            </span>{" "}
                            brief is validated and ready — choose WhatsApp or your
                            email app below to send it directly to Muhammed Shafi
                            with zero middlemen.
                          </>
                        )}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <a
                          href={submitState.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent("whatsapp_click", {
                              location: "contact_handoff",
                              intent: "form_handoff",
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#AE00FF] px-5 py-3 font-mono text-xs font-medium text-white shadow-[0_8px_24px_-6px_rgba(174,0,255,0.55)] transition-transform hover:scale-[1.02]"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <a
                          href={submitState.mailtoUrl}
                          onClick={() =>
                            trackEvent("email_click", {
                              location: "contact_handoff",
                              method: "mailto",
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-5 py-3 font-mono text-xs font-medium text-[#0A0A0A] transition-colors hover:border-[#AE00FF] hover:text-[#7A00B8]"
                        >
                          <Mail className="h-4 w-4 text-[#AE00FF]" aria-hidden="true" />
                          <span>Send via Email App</span>
                        </a>
                      </div>

                      <div className="mt-6">
                        <MagneticButton
                          onClick={() => {
                            setSubmitState(null);
                            setName("");
                            setEmail("");
                            setMessage("");
                          }}
                          variant="secondary"
                        >
                          <span>Edit or Start New Brief</span>
                        </MagneticButton>
                      </div>
                    </m.div>
                  ) : (
                    <m.form
                      key="contact-form"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="sr-only"
                      />
                      <div>
                        {requestedLocation && (
                          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFD2EE] bg-[#FAF7FC] px-3 py-1 font-mono text-[11px] text-[#7A00B8]">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Regional focus: {requestedLocation}, Kerala</span>
                          </div>
                        )}
                        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                          Project Type
                        </span>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {portfolioData.contactProjectTypes.map((type) => {
                            const active = selectedType === type;
                            return (
                              <button
                                key={type}
                                type="button"
                                suppressHydrationWarning
                                onClick={() => setSelectedType(type)}
                                className={`min-h-[44px] rounded-full border px-4 py-2 font-mono text-xs transition-all duration-200 ${
                                  active
                                    ? "border-[#AE00FF] bg-[#AE00FF] text-white shadow-[0_0_20px_rgba(174,0,255,0.38)]"
                                    : "border-[#EAE2F0] bg-[#FAF7FC] text-[#2D3748] hover:border-[#AE00FF]/45 hover:text-[#7A00B8]"
                                }`}
                              >
                                {type}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-[#0A0A0A]"
                          >
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            suppressHydrationWarning
                            value={name}
                            onFocus={handleFormStart}
                            onChange={(e) => {
                              handleFormStart();
                              setName(e.target.value);
                            }}
                            placeholder="Alex Rivera"
                            className="w-full rounded-xl border border-[#EAE2F0] bg-white px-4 py-3.5 text-sm text-[#0A0A0A] placeholder:text-[#2D3748]/45 transition-all duration-200 focus:border-[#AE00FF] focus:outline-none focus:ring-4 focus:ring-[#AE00FF]/15"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-[#0A0A0A]"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            suppressHydrationWarning
                            value={email}
                            onFocus={handleFormStart}
                            onChange={(e) => {
                              handleFormStart();
                              setEmail(e.target.value);
                            }}
                            placeholder="alex@company.com"
                            className="w-full rounded-xl border border-[#EAE2F0] bg-white px-4 py-3.5 text-sm text-[#0A0A0A] placeholder:text-[#2D3748]/45 transition-all duration-200 focus:border-[#AE00FF] focus:outline-none focus:ring-4 focus:ring-[#AE00FF]/15"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-[#0A0A0A]"
                        >
                          Project Details
                        </label>
                        <textarea
                          id="contact-message"
                          required
                          suppressHydrationWarning
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share a quick overview of your project, timeline, and goals..."
                          className="w-full resize-none rounded-xl border border-[#EAE2F0] bg-white px-4 py-3.5 text-sm text-[#0A0A0A] placeholder:text-[#2D3748]/45 transition-all duration-200 focus:border-[#AE00FF] focus:outline-none focus:ring-4 focus:ring-[#AE00FF]/15"
                        />
                      </div>

                      {submitError && (
                        <p
                          role="alert"
                          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                          {submitError}
                        </p>
                      )}

                      <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                        <span className="font-mono text-[11px] text-[#2D3748]/75">
                          Selected: {selectedType}
                        </span>
                        <MagneticButton
                          type="submit"
                          size="lg"
                          disabled={isSubmitting}
                        >
                          <span>
                            {isSubmitting ? "Preparing..." : "Prepare Inquiry"}
                          </span>
                          <Send className="h-4 w-4" />
                        </MagneticButton>
                      </div>
                    </m.form>
                  )}
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </RevealFade>

          {/* Services Quick Links */}
          <RevealFade delay={0.22} y={16}>
            <div className="mt-6 rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/80 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-extrabold text-[#0A0A0A]">
                  Services Available
                </h3>
                <TransitionLink
                  href="/services"
                  className="inline-flex min-h-[44px] items-center font-mono text-xs text-[#7A00B8] hover:text-[#AE00FF]"
                >
                  Full Service Guide →
                </TransitionLink>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {portfolioData.services.map((service) => (
                  <TransitionLink
                    key={service.id}
                    href={`/services#${service.id}`}
                    onClick={() =>
                      trackEvent("service_enquiry", {
                        service_id: service.id,
                        location: "contact_quick_links",
                      })
                    }
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#EAE2F0] bg-white px-4 py-2 font-mono text-xs text-[#2D3748] transition-colors hover:border-[#AE00FF]/50 hover:text-[#7A00B8]"
                  >
                    {service.title}
                  </TransitionLink>
                ))}
              </div>
            </div>
          </RevealFade>
        </div>
      </div>

      <ScrollHairline className="my-16" />

      {/* Consultation Process & Contact FAQ */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <section aria-labelledby="consultation-process-heading" className="lg:col-span-6">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
            Consultation Workflow
          </span>
          <h2
            id="consultation-process-heading"
            className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl"
          >
            How a project moves from inquiry to launch.
          </h2>
          <div className="mt-6 space-y-4">
            {CONSULTATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#EAE2F0] bg-white p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-medium text-[#7A00B8]">
                    {item.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-faq-heading" className="lg:col-span-6">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
            Quick Answers
          </span>
          <h2
            id="contact-faq-heading"
            className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl"
          >
            Common hiring &amp; consultation questions.
          </h2>
          <div className="mt-6 space-y-4">
            {CONTACT_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/75 p-5"
              >
                <h3 className="font-display text-base font-bold text-[#0A0A0A]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2D3748]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
