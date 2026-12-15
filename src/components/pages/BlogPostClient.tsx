"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Globe,
  Layers,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  portfolioData,
  type BlogPostItem,
  type ProjectItem,
  type ServiceItem,
} from "@/data/portfolioData";
import { locationLandingPages } from "@/data/locationLandingPages";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import { trackEvent } from "@/lib/analytics";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  MaskedLines,
  RevealFade,
  ScrollHairline,
} from "@/components/ui/MaskedReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

interface BlogPostClientProps {
  post: BlogPostItem;
  canonicalUrl: string;
  relatedServices: ServiceItem[];
  relatedProjects: ProjectItem[];
  otherPosts: BlogPostItem[];
}

export function BlogPostClient({
  post,
  canonicalUrl,
  relatedServices,
  relatedProjects,
  otherPosts,
}: BlogPostClientProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    post.faqs?.[0]?.id ?? null
  );

  const matchedLandingServices = post.relatedServiceSlugs?.length
    ? serviceLandingPages.filter((s) => post.relatedServiceSlugs?.includes(s.slug))
    : [];

  const matchedLocations = post.relatedLocationSlugs?.length
    ? locationLandingPages.filter((loc) =>
        post.relatedLocationSlugs?.includes(loc.slug)
      )
    : [];

  const ctaHref = post.cta?.serviceOption
    ? `/contact?service=${encodeURIComponent(post.cta.serviceOption)}`
    : "/contact";

  const whatsappDigits = portfolioData.personal.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello ${portfolioData.personal.firstName}, I read "${post.title}" and would like to discuss my website project.`
  )}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2400);
    } catch {
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2400);
    }
  };

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(post.title);

  return (
    <article className="mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
      {/* Breadcrumb & Back Link */}
      <RevealFade y={10}>
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#2D3748]/80"
        >
          <TransitionLink href="/" className="hover:text-[#7A00B8]">
            Home
          </TransitionLink>
          <span className="text-[#AE00FF]" aria-hidden="true">/</span>
          <TransitionLink href="/blog" className="hover:text-[#7A00B8]">
            Blog
          </TransitionLink>
          <span className="text-[#AE00FF]" aria-hidden="true">/</span>
          <span className="truncate font-medium text-[#7A00B8]">
            {post.category}
          </span>
        </nav>

        <div className="mt-5">
          <TransitionLink
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-4 py-2 font-mono text-xs text-[#7A00B8] transition-all duration-200 hover:border-[#AE00FF]/45 hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Articles</span>
          </TransitionLink>
        </div>
      </RevealFade>

      {/* Article Hero Header */}
      <header className="mt-8 max-w-4xl">
        <RevealFade y={12}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
              <BookOpen className="h-3 w-3 text-[#AE00FF]" aria-hidden="true" />
              {post.category}
            </span>
            <time
              dateTime={post.publishedAt}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#2D3748]/80"
            >
              <Calendar className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
              {post.date}
            </time>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[#2D3748]/80">
              <Clock className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>
        </RevealFade>

        <MaskedLines
          as="h1"
          immediate
          className="max-w-4xl"
          lines={[post.title]}
          lineClassName="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] sm:text-5xl"
        />

        <RevealFade delay={0.14} y={14}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2D3748] sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#EAE2F0] bg-white px-3 py-1 font-mono text-[11px] text-[#2D3748]"
              >
                {tag}
              </span>
            ))}
          </div>
        </RevealFade>
      </header>

      <ScrollHairline className="my-12" />

      {post.featuredImage && (
        <div className="mb-10 overflow-hidden rounded-3xl border border-[#EAE2F0] bg-[#FAF7FC]">
          <div className="relative aspect-[1200/630] w-full">
            <Image
              src={post.featuredImage.url}
              alt={post.featuredImage.alt}
              width={post.featuredImage.width}
              height={post.featuredImage.height}
              priority
              sizes="(max-width: 768px) 94vw, 1100px"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Main Content + Sidebar Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-10 lg:col-span-8">
          {/* Direct Answer GEO Box */}
          {post.directAnswer && (
            <section
              aria-labelledby="direct-answer-heading"
              className="rounded-2xl border border-[#DFD2EE] bg-gradient-to-br from-[#F9F5FF] via-[#FFFFFF] to-[#FAF7FC] p-6 sm:p-7"
            >
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                <Sparkles className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                <span>Quick Answer</span>
              </div>
              <h2
                id="direct-answer-heading"
                className="mt-2 font-display text-xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-2xl"
              >
                {post.directAnswer.heading}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#2D3748]">
                {post.directAnswer.answer}
              </p>
            </section>
          )}

          {/* Key Takeaways Summary Box */}
          <RevealFade y={14}>
            <section
              aria-labelledby="key-takeaways-heading"
              className="rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC] p-6 sm:p-7"
            >
              <h2
                id="key-takeaways-heading"
                className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]"
              >
                Key Takeaways
              </h2>
              <ul className="mt-4 space-y-2.5">
                {post.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0A0A0A] sm:text-base"
                  >
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#AE00FF] text-white">
                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </RevealFade>

          {/* Structured Article Sections */}
          <div className="space-y-9">
            {post.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-4"
              >
                <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base leading-relaxed text-[#2D3748] sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pl-1 pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-base leading-relaxed text-[#2D3748]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AE00FF]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.subsections && section.subsections.length > 0 && (
                  <div className="space-y-5 pt-2">
                    {section.subsections.map((sub, subIdx) => (
                      <div key={subIdx} className="space-y-2">
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A]">
                          {sub.heading}
                        </h3>
                        {sub.paragraphs.map((p, spIdx) => (
                          <p
                            key={spIdx}
                            className="text-base leading-relaxed text-[#2D3748]"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
                {section.table && (
                  <div className="overflow-x-auto rounded-2xl border border-[#EAE2F0] bg-white">
                    <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                      {section.table.caption && (
                        <caption className="border-b border-[#EAE2F0] bg-[#FAF7FC] px-4 py-3 text-left font-mono text-xs uppercase tracking-wider text-[#7A00B8]">
                          {section.table.caption}
                        </caption>
                      )}
                      <thead className="bg-[#FAF7FC] text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="border-b border-[#EAE2F0] px-4 py-3"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAE2F0] text-[#2D3748]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#FAF7FC]/55">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 align-top leading-relaxed ${
                                  cIdx === 0 ? "font-semibold text-[#0A0A0A]" : ""
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Article FAQs */}
          {post.faqs && post.faqs.length > 0 && (
            <section
              aria-labelledby="article-faqs-heading"
              className="border-t border-[#EAE2F0] pt-8"
            >
              <h2
                id="article-faqs-heading"
                className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A]"
              >
                Frequently Asked Questions
              </h2>
              <div className="mt-4 space-y-3">
                {post.faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="overflow-hidden rounded-2xl border border-[#EAE2F0] bg-white"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#0A0A0A] transition-colors hover:bg-[#FAF7FC]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#7A00B8] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#EAE2F0] px-5 py-4 text-sm leading-relaxed text-[#2D3748]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Mid/Bottom Article Conversion CTA */}
          {post.cta && (
            <section className="rounded-3xl border border-[#DFD2EE] bg-gradient-to-br from-[#FAF7FC] to-white p-6 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                Next Step
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A]">
                {post.cta.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2D3748] sm:text-base">
                {post.cta.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={ctaHref}
                  size="lg"
                  onClick={() =>
                    trackEvent("blog_cta_click", {
                      post_slug: post.slug,
                      cta_label: post.cta?.buttonLabel,
                      location: "article_body_cta",
                    })
                  }
                >
                  <span>{post.cta.buttonLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton
                  href={whatsappUrl}
                  external
                  variant="secondary"
                  size="lg"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      location: `blog_${post.slug}`,
                      intent: "article_consultation",
                    })
                  }
                >
                  <Phone className="h-4 w-4 text-[#AE00FF]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </MagneticButton>
              </div>
            </section>
          )}

          {/* Sources & Technical References */}
          {post.sources && post.sources.length > 0 && (
            <section
              aria-labelledby="article-sources-heading"
              className="rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/70 p-5"
            >
              <h2
                id="article-sources-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]"
              >
                Sources &amp; Technical References
              </h2>
              <ul className="mt-3 space-y-1.5 text-xs text-[#2D3748]">
                {post.sources.map((src, sIdx) => (
                  <li key={sIdx}>
                    {src.url ? (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 font-medium text-[#7A00B8] hover:underline"
                      >
                        <span>{src.label}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span>{src.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Related Case Studies */}
          {relatedProjects.length > 0 && (
            <section
              aria-labelledby="related-projects-heading"
              className="border-t border-[#EAE2F0] pt-8"
            >
              <h2
                id="related-projects-heading"
                className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]"
              >
                Applied in Live Client Work
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedProjects.map((project) => (
                  <SpotlightCard key={project.id} enableTilt={false}>
                    <TransitionLink
                      href={`/work/${project.slug}`}
                      onClick={() =>
                        trackEvent("portfolio_click", {
                          project_slug: project.slug,
                          project_category: project.category,
                          location: "blog_post_related",
                        })
                      }
                      className="flex h-full flex-col justify-between p-5"
                    >
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                          {project.category} · {project.year}
                        </span>
                        <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#0A0A0A] group-hover:text-[#7A00B8]">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#2D3748]">
                          {project.summary}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-[#7A00B8]">
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </TransitionLink>
                  </SpotlightCard>
                ))}
              </div>
            </section>
          )}

          {/* Author E-E-A-T Bio Card */}
          <section
            aria-labelledby="author-bio-heading"
            className="rounded-3xl border border-white/10 bg-[#07060B] p-6 text-white sm:p-8"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D966FF]">
              Written By
            </span>
            <h2
              id="author-bio-heading"
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-white"
            >
              {portfolioData.personal.name}
            </h2>
            <p className="mt-1 font-mono text-xs text-[#D966FF]">
              {portfolioData.personal.role} · Founder, Zaynlo Advertising Agency
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#B8B2C8] sm:text-base">
              {portfolioData.personal.shortBio}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[#D8D3E6]">
                <MapPin className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                {portfolioData.personal.location}
              </span>
              <TransitionLink
                href="/about"
                className="font-mono text-[#E5B8FF] underline-offset-4 hover:underline"
              >
                About &amp; Credentials →
              </TransitionLink>
              <TransitionLink
                href="/contact"
                onClick={() =>
                  trackEvent("consultation_click", {
                    cta_label: "blog_author_book_consultation",
                    location: post.slug,
                  })
                }
                className="font-mono text-[#E5B8FF] underline-offset-4 hover:underline"
              >
                Book Consultation →
              </TransitionLink>
            </div>
          </section>
        </div>

        {/* Sticky Sidebar: TOC, Social Sharing & Related Services */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="lg:sticky lg:top-28 lg:space-y-6">
            {/* Table of Contents */}
            <div className="rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC]/80 p-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                On This Page
              </h2>
              <nav aria-label="Table of contents" className="mt-3">
                <ul className="space-y-2 text-sm">
                  {post.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-start gap-2 rounded-lg py-1 text-[#2D3748] transition-colors hover:text-[#7A00B8]"
                      >
                        <span className="font-mono text-xs text-[#AE00FF]">
                          0{idx + 1}
                        </span>
                        <span className="leading-snug">{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Specialist Services & Regional Hubs */}
            {(matchedLandingServices.length > 0 || relatedServices.length > 0) && (
              <div className="rounded-2xl border border-[#EAE2F0] bg-white p-5">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                  Related Services
                </h2>
                <div className="mt-3 space-y-3">
                  {matchedLandingServices.map((srv) => (
                    <TransitionLink
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      onClick={() =>
                        trackEvent("service_enquiry", {
                          service_id: srv.slug,
                          location: `blog_sidebar_${post.slug}`,
                        })
                      }
                      className="block rounded-xl border border-[#EAE2F0] bg-[#FAF7FC]/70 p-3.5 transition-all hover:border-[#AE00FF]/45 hover:bg-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#0A0A0A]">
                          <Layers className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                          <span>{srv.shortLabel}</span>
                        </h3>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#AE00FF]" aria-hidden="true" />
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-[#2D3748]">
                        {srv.metaDescription}
                      </p>
                    </TransitionLink>
                  ))}

                  {matchedLandingServices.length === 0 &&
                    relatedServices.map((service) => {
                      const targetHref =
                        service.id === "service-01"
                          ? "/services/full-stack-development"
                          : service.id === "service-02"
                            ? "/services/wordpress-development"
                            : service.id === "service-05"
                              ? "/services/seo"
                              : service.id === "service-03" || service.id === "service-04"
                                ? "/services/nextjs-development"
                                : service.id === "service-06"
                                  ? "/services/software-development"
                                  : `/services#${service.id}`;
                      return (
                        <TransitionLink
                          key={service.id}
                          href={targetHref}
                          onClick={() =>
                            trackEvent("service_enquiry", {
                              service_id: service.id,
                              location: "blog_post_sidebar",
                            })
                          }
                          className="block rounded-xl border border-[#EAE2F0] bg-[#FAF7FC]/70 p-3.5 transition-all hover:border-[#AE00FF]/45 hover:bg-white"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-sm font-bold text-[#0A0A0A]">
                              {service.title}
                            </h3>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#AE00FF]" aria-hidden="true" />
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs text-[#2D3748]">
                            {service.shortDescription}
                          </p>
                        </TransitionLink>
                      );
                    })}
                </div>

                {matchedLocations.length > 0 && (
                  <div className="mt-4 border-t border-[#EAE2F0] pt-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                      Kerala Service Areas
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {matchedLocations.map((loc) => (
                        <TransitionLink
                          key={loc.slug}
                          href={`/locations/${loc.slug}`}
                          className="inline-flex min-h-[36px] items-center rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3 py-1 font-mono text-[11px] text-[#0A0A0A] hover:border-[#AE00FF] hover:text-[#7A00B8]"
                        >
                          {loc.locationName}
                        </TransitionLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Social Sharing */}
            <div className="rounded-2xl border border-[#EAE2F0] bg-white p-5">
              <div className="flex items-center gap-2">
                <Globe className="h-3.5 w-3.5 text-[#AE00FF]" aria-hidden="true" />
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
                  Share Article
                </h2>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3.5 py-2 font-mono text-xs text-[#0A0A0A] transition-colors hover:border-[#AE00FF] hover:text-[#7A00B8]"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3.5 py-2 font-mono text-xs text-[#0A0A0A] transition-colors hover:border-[#AE00FF] hover:text-[#7A00B8]"
                >
                  X / Twitter
                </a>
                <a
                  href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3.5 py-2 font-mono text-xs text-[#0A0A0A] transition-colors hover:border-[#AE00FF] hover:text-[#7A00B8]"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE2F0] bg-[#FAF7FC] px-3.5 py-2 font-mono text-xs text-[#7A00B8] transition-colors hover:border-[#AE00FF] hover:bg-[#AE00FF] hover:text-white"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EAE2F0] bg-[#FAF7FC] p-5">
              <p className="text-sm font-semibold text-[#0A0A0A]">
                Planning a React, Next.js, or WordPress website?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2D3748]">
                Discuss your timeline with Muhammed Shafi — serving{" "}
                <TransitionLink
                  href="/locations/pattambi"
                  className="font-medium text-[#7A00B8] hover:underline"
                >
                  Pattambi
                </TransitionLink>
                ,{" "}
                <TransitionLink
                  href="/locations/malappuram"
                  className="font-medium text-[#7A00B8] hover:underline"
                >
                  Perinthalmanna &amp; Malappuram
                </TransitionLink>
                ,{" "}
                <TransitionLink
                  href="/locations/palakkad"
                  className="font-medium text-[#7A00B8] hover:underline"
                >
                  Palakkad
                </TransitionLink>
                , Kerala, and remote teams.
              </p>
              <div className="mt-4">
                <MagneticButton
                  href="/contact"
                  size="md"
                  onClick={() =>
                    trackEvent("consultation_click", {
                      cta_label: "blog_sidebar_request_consultation",
                      location: post.slug,
                    })
                  }
                >
                  <span>Request a Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Continue Reading Other Articles */}
      {otherPosts.length > 0 && (
        <section
          aria-labelledby="continue-reading-heading"
          className="mt-16 border-t border-[#EAE2F0] pt-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="continue-reading-heading"
              className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A]"
            >
              Continue Reading
            </h2>
            <TransitionLink
              href="/blog"
              className="font-mono text-xs text-[#7A00B8] hover:text-[#AE00FF]"
            >
              All Articles →
            </TransitionLink>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherPosts.map((other) => (
              <SpotlightCard key={other.id} enableTilt={false}>
                <TransitionLink
                  href={`/blog/${other.slug}`}
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                      {other.category} · {other.readTime}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-[#0A0A0A] group-hover:text-[#7A00B8]">
                      {other.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#2D3748]">
                      {other.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-[#7A00B8]">
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </TransitionLink>
              </SpotlightCard>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
