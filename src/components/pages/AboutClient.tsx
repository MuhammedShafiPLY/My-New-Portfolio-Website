"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  MaskedLines,
  RevealFade,
  ScrollHairline,
  SectionHeader,
} from "@/components/ui/MaskedReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { DarkMotionBackdrop } from "@/components/ui/MotionGraphics";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function AboutClient() {
  const heroRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHeroScroll = useSpring(heroScroll, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });
  const heroOrbY = useTransform(smoothHeroScroll, [0, 1], [0, 80]);
  const heroRingRotate = useTransform(smoothHeroScroll, [0, 1], [0, 65]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="relative overflow-x-clip pb-12">
      {/* =====================================================================
          SIMPLE ABOUT BANNER (Matching Home Page Banner Style)
      ===================================================================== */}
      <section
        ref={heroRef}
        className="relative flex min-h-[78vh] items-center pb-12 pt-24 sm:pb-16 sm:pt-28"
      >
        <div
          aria-hidden="true"
          className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]"
        />

        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: heroOrbY }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: [1, 1.07, 1],
                  opacity: [0.46, 0.68, 0.46],
                }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 top-14 h-[360px] w-[360px] -translate-x-1/2 rounded-full blur-3xl sm:h-[480px] sm:w-[480px]"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(174, 0, 255, 0.18) 0%, rgba(122, 0, 184, 0.08) 48%, transparent 72%)",
            }}
          />
        </motion.div>

        <motion.svg
          aria-hidden="true"
          viewBox="0 0 320 320"
          style={prefersReducedMotion ? undefined : { rotate: heroRingRotate }}
          className="pointer-events-none absolute right-[6%] top-24 hidden h-56 w-56 opacity-30 lg:block"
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
        </motion.svg>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-white/95 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0A] shadow-sm backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#AE00FF] shadow-[0_0_8px_#AE00FF]" />
                {portfolioData.personal.name}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A00B8]">
                {portfolioData.personal.role}
              </span>
            </motion.div>

            <MaskedLines
              as="h1"
              immediate
              delayOffset={0.06}
              className="max-w-xl"
              lines={["Full Stack Developer,", "Trainer & Agency Founder."]}
              lineClassName="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] bg-gradient-to-r from-[#0A0A0A] via-[#2F1547] to-[#AE00FF] bg-clip-text text-transparent"
            />

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#2D3748] sm:text-lg"
            >
              {portfolioData.personal.shortBio}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.36,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="/work" size="lg">
                <span>View Selected Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton href="/contact" variant="secondary" size="lg">
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4 text-[#AE00FF]" />
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.44,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EAE2F0] pt-5 font-mono text-xs text-[#2D3748]"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#AE00FF]" />
                {portfolioData.personal.location}
              </span>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#AE00FF]"
              >
                <Mail className="h-3.5 w-3.5 text-[#AE00FF]" />
                {portfolioData.personal.email}
              </a>
              <a
                href={`tel:${portfolioData.personal.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#AE00FF]"
              >
                <Phone className="h-3.5 w-3.5 text-[#AE00FF]" />
                {portfolioData.personal.phone}
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 20, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.68,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto max-w-[350px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full opacity-60 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 55%, rgba(174, 0, 255, 0.22), transparent 70%)",
                }}
              />
              {portfolioData.personal.portrait.imageUrl ? (
                <Image
                  src={portfolioData.personal.portrait.imageUrl}
                  alt={portfolioData.personal.name}
                  width={1086}
                  height={1448}
                  priority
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PROFESSIONAL SUMMARY & HIGHLIGHTS
      ===================================================================== */}
      <section className="border-t border-[#EAE2F0] bg-[#FAF7FC]/75 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Professional Summary"
            title="Engineering, mentoring & agency leadership."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              {portfolioData.personal.extendedBio.map((para, i) => (
                <RevealFade key={i} delay={i * 0.06} y={14}>
                  <p className="text-base leading-relaxed text-[#2D3748]">
                    {para}
                  </p>
                </RevealFade>
              ))}
              <RevealFade delay={0.14} y={14}>
                <p className="text-sm leading-relaxed text-[#2D3748] sm:text-base">
                  Based in Pattambi, Kerala, I partner directly with businesses across{" "}
                  <strong className="font-semibold text-[#0A0A0A]">
                    Perinthalmanna, Malappuram, Palakkad, Kerala, India, and remote global teams
                  </strong>{" "}
                  through{" "}
                  <TransitionLink
                    href="/services"
                    className="font-medium text-[#7A00B8] underline-offset-4 hover:underline"
                  >
                    Full Stack, WordPress, and Technical SEO services
                  </TransitionLink>
                  , backed by{" "}
                  <TransitionLink
                    href="/work"
                    className="font-medium text-[#7A00B8] underline-offset-4 hover:underline"
                  >
                    {portfolioData.projects.length} live client websites
                  </TransitionLink>{" "}
                  and{" "}
                  <TransitionLink
                    href="/blog"
                    className="font-medium text-[#7A00B8] underline-offset-4 hover:underline"
                  >
                    practical engineering articles
                  </TransitionLink>
                  .
                </p>
              </RevealFade>
            </div>

            <div className="space-y-3 lg:col-span-6">
              {portfolioData.personal.aboutHighlights.map((point, idx) => (
                <RevealFade key={point} delay={idx * 0.06} y={14}>
                  <div className="flex items-start gap-3 rounded-2xl border border-[#EAE2F0] bg-white p-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#AE00FF]/12 text-[#AE00FF]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-sm leading-relaxed text-[#0A0A0A] sm:text-base">
                      {point}
                    </p>
                  </div>
                </RevealFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          DARK OBSIDIAN SECTION — EXPERIENCE, RESUME PROJECTS & EDUCATION
      ===================================================================== */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#07060B] py-16 text-white sm:py-20">
        <DarkMotionBackdrop />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            tone="dark"
            eyebrow="Experience & Background"
            title="Career milestones & education."
            description="Full-stack engineering, web development training, and agency leadership."
          />

          {/* Professional Experience */}
          <div className="mb-6 flex items-center gap-3">
            <Briefcase className="h-5 w-5 text-[#D966FF]" />
            <h3 className="font-display text-2xl font-extrabold text-white">
              Professional Experience
            </h3>
          </div>

          <div ref={timelineRef} className="relative pl-8 sm:pl-12">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-white/10 sm:left-[15px]"
            />

            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { scaleY: lineScaleY, originY: 0 }
              }
              className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-gradient-to-b from-[#7A00B8] via-[#AE00FF] to-[#D966FF] shadow-[0_0_18px_rgba(174,0,255,0.85)] sm:left-[15px]"
            />

            <div className="space-y-6">
              {portfolioData.experience.map((item, idx) => (
                <RevealFade key={item.id} delay={idx * 0.08} y={20}>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border border-[#AE00FF]/60 bg-[#07060B] shadow-[0_0_18px_rgba(174,0,255,0.55)] sm:-left-12 sm:h-8 sm:w-8"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#AE00FF]" />
                    </span>

                    <SpotlightCard variant="dark" enableTilt={false}>
                      <div className="p-6 sm:p-7">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                          <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#D966FF]">
                            {item.period}
                          </span>
                          <span className="font-mono text-xs text-white/65">
                            {item.company} · {item.location}
                          </span>
                        </div>

                        <h4 className="mt-2.5 font-display text-2xl font-extrabold tracking-[-0.03em] text-white">
                          {item.role}
                        </h4>

                        <p className="mt-2 text-sm leading-relaxed text-[#B8B2C8] sm:text-base">
                          {item.description}
                        </p>

                        <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
                          {item.highlights.map((hl) => (
                            <li
                              key={hl}
                              className="flex items-start gap-2 text-sm text-[#D6D0E4]"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AE00FF]" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </SpotlightCard>
                  </div>
                </RevealFade>
              ))}
            </div>
          </div>

          {/* Selected Software & Web Systems */}
          <div className="mt-14 border-t border-white/10 pt-12">
            <div className="mb-6 flex items-center gap-3">
              <Code2 className="h-5 w-5 text-[#D966FF]" />
              <h3 className="font-display text-2xl font-extrabold text-white">
                Selected Software &amp; Web Systems
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {portfolioData.resumeProjects.map((proj, idx) => (
                <RevealFade key={proj.id} delay={idx * 0.06} y={16}>
                  <SpotlightCard variant="dark" className="h-full" enableTilt={false}>
                    <div className="flex h-full flex-col justify-between p-6">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#D966FF]">
                          {proj.technologies}
                        </span>
                        <h4 className="mt-2 font-display text-xl font-extrabold tracking-[-0.02em] text-white">
                          {proj.title}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#B8B2C8]">
                          {proj.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </RevealFade>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mt-14 border-t border-white/10 pt-12">
            <div className="mb-6 flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-[#D966FF]" />
              <h3 className="font-display text-2xl font-extrabold text-white">
                Education
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {portfolioData.education.map((edu, idx) => (
                <RevealFade key={edu.id} delay={idx * 0.06} y={16}>
                  <SpotlightCard variant="dark" className="h-full" enableTilt={false}>
                    <div className="flex h-full flex-col justify-between p-6">
                      <div>
                        <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#D966FF]">
                          {edu.period}
                        </span>
                        <h4 className="mt-2 font-display text-xl font-extrabold tracking-[-0.02em] text-white">
                          {edu.title}
                        </h4>
                        <p className="mt-1 font-mono text-xs text-white/75">
                          {edu.institution}
                        </p>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#B8B2C8]">
                        {edu.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </RevealFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          TECHNICAL SKILLS, PROFESSIONAL SKILLS & LANGUAGES
      ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-16">
        <SectionHeader
          eyebrow="Skills & Capabilities"
          title="Technical stack & professional strengths."
          description="Full-stack web technologies, WordPress ecosystem, deployment infrastructure, and leadership skills."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioData.skillGroups.map((group, idx) => (
            <RevealFade key={group.id} delay={idx * 0.08}>
              <SpotlightCard className="h-full" enableTilt={false}>
                <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#7A00B8]">
                        {group.subtitle}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#AE00FF]" />
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A]">
                      {group.title}
                    </h3>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="cursor-default rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3 py-1.5 font-mono text-xs text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AE00FF] hover:bg-[#AE00FF] hover:text-white hover:shadow-[0_6px_18px_-4px_rgba(174,0,255,0.45)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </RevealFade>
          ))}
        </div>

        {/* Professional Skills & Languages Row */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <RevealFade className="lg:col-span-8">
            <div className="h-full rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/80 p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <Award className="h-4 w-4 text-[#AE00FF]" />
                <h3 className="font-display text-lg font-extrabold text-[#0A0A0A]">
                  Professional Skills
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {portfolioData.professionalSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#EAE2F0] bg-white px-3.5 py-1.5 font-mono text-xs text-[#2D3748]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </RevealFade>

          <RevealFade delay={0.08} className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/80 p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[#AE00FF]" />
                <h3 className="font-display text-lg font-extrabold text-[#0A0A0A]">
                  Languages
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {portfolioData.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-[#AE00FF]/25 bg-white px-4 py-1.5 font-mono text-xs font-medium text-[#7A00B8]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </RevealFade>
        </div>

        <ScrollHairline className="mt-12" />
      </section>
    </div>
  );
}
