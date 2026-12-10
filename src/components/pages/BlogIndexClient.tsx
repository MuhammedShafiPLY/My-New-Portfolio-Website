"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Calendar, Clock } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  MaskedLines,
  RevealFade,
  ScrollHairline,
} from "@/components/ui/MaskedReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function BlogIndexClient() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
      <div className="max-w-3xl">
        <RevealFade y={12}>
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span className="font-mono text-xs font-medium text-[#7A00B8]">
              01
            </span>
            <span className="h-px w-6 bg-[#AE00FF]/45" />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
              Blog &amp; Engineering Notes
            </span>
          </div>
        </RevealFade>

        <MaskedLines
          as="h1"
          immediate
          className="mt-1 max-w-2xl"
          lines={["Notes on Motion,", "UI & Full Stack Craft."]}
          lineClassName="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl lg:text-[3.25rem]"
        />

        <RevealFade delay={0.14} y={16}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#2D3748] sm:text-lg">
            Practical writing by{" "}
            <TransitionLink
              href="/about"
              className="font-medium text-[#7A00B8] underline-offset-4 hover:underline"
            >
              Muhammed Shafi
            </TransitionLink>{" "}
            on 60fps scroll choreography, editorial UX systems, React/Next.js
            architecture, and SEO-ready web builds from Kerala.
          </p>
        </RevealFade>
      </div>

      <ScrollHairline className="my-12" />

      <section aria-labelledby="published-articles-heading">
        <h2
          id="published-articles-heading"
          className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]"
        >
          Published Articles ({String(portfolioData.blogs.length).padStart(2, "0")})
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioData.blogs.map((post, idx) => (
            <RevealFade key={post.id} delay={idx * 0.08}>
              <SpotlightCard className="h-full">
                <article className="relative flex h-full w-full flex-col justify-between p-6 text-left">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                        <BookOpen className="h-3 w-3 text-[#AE00FF]" aria-hidden="true" />
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#2D3748]/75">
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

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-2.5 py-0.5 font-mono text-[10px] text-[#2D3748]/85"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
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
                      className="inline-flex items-center gap-1 rounded-md font-medium text-[#7A00B8] after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE00FF] focus-visible:ring-offset-2"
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

      {/* Explore Services & Case Studies CTA Strip */}
      <RevealFade delay={0.1} y={16}>
        <section className="mt-16 rounded-3xl border border-[#EAE2F0] bg-[#FAF7FC] p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                Applied Practice
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                Looking to put these web patterns into production?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2D3748] sm:text-base">
                Explore live{" "}
                <TransitionLink
                  href="/work"
                  className="font-medium text-[#7A00B8] underline-offset-4 hover:underline"
                >
                  client case studies
                </TransitionLink>{" "}
                or review{" "}
                <TransitionLink
                  href="/services"
                  className="font-medium text-[#7A00B8] underline-offset-4 hover:underline"
                >
                  Full Stack, WordPress, and Technical SEO services
                </TransitionLink>{" "}
                available across Kerala and remote teams worldwide.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton href="/services" variant="secondary" size="md">
                <span>View Services</span>
                <ArrowRight className="h-4 w-4 text-[#AE00FF]" />
              </MagneticButton>
              <MagneticButton href="/contact" size="md">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </section>
      </RevealFade>
    </div>
  );
}
