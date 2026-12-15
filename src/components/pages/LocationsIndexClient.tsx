"use client";

import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Globe,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import {
  LOCATION_SERVICE_COVERAGE,
  locationLandingPages,
} from "@/data/locationLandingPages";
import { trackEvent } from "@/lib/analytics";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import {
  MaskedLines,
  SectionHeader,
} from "@/components/ui/MaskedReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function LocationsIndexClient() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#11081A]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#EAE2F0] bg-[#FFFFFF] pb-14 pt-28 sm:pb-16 sm:pt-32">
        <div
          aria-hidden="true"
          className="bg-arch-grid pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#5A4B6C]"
          >
            <TransitionLink
              href="/"
              className="inline-flex min-h-[44px] items-center hover:text-[#7A00B8]"
            >
              Home
            </TransitionLink>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#7A00B8]">Locations</span>
          </nav>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EAE2F0] bg-[#F7F5FA] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7A00B8]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kerala & Remote Service Coverage</span>
          </div>

          <MaskedLines
            as="h1"
            immediate
            lines={["Web Development Service Locations in Kerala"]}
            className="max-w-4xl text-4xl font-bold tracking-[-0.03em] text-[#11081A] sm:text-5xl lg:text-6xl"
          />

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#4C3D5E] sm:text-lg">
            Operating from my verified studio base in{" "}
            <strong className="font-semibold text-[#11081A]">
              Pattambi, Kerala (679307)
            </strong>
            , I collaborate directly with businesses across Palakkad,
            Malappuram, and the Perinthalmanna corridor—as well as remotely with
            teams across Kerala, India, and international markets.
          </p>
        </div>
      </section>

      {/* Regional Location Pages Grid */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeader
          eyebrow="Dedicated Local Hubs"
          title="Explore regional web development guides"
          description="Each regional hub explains practical local collaboration, sector-relevant capabilities, and direct project enquiry paths without duplicate branch claims."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {locationLandingPages.map((loc) => (
            <SpotlightCard
              key={loc.slug}
              className="flex h-full flex-col justify-between p-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5FA] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {loc.serviceBaseBadge}
                </span>
                <h2 className="mt-4 text-2xl font-bold text-[#11081A]">
                  Web Developer in {loc.locationName}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#5A4B6C]">
                  {loc.districtLabel}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4C3D5E]">
                  {loc.heroSummary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#EAE2F0] pt-4 text-xs text-[#4C3D5E]">
                  {loc.nearbyLocalities.slice(0, 4).map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#7A00B8]"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <TransitionLink
                  href={`/locations/${loc.slug}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#DFD2EE] bg-[#FAF8FC] px-4 py-2.5 text-sm font-semibold text-[#7A00B8] transition-colors hover:bg-[#7A00B8] hover:text-white"
                >
                  <span>Explore {loc.locationName} Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TransitionLink>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Honest Base Disclosure + Coverage Overview */}
      <section className="border-y border-[#EAE2F0] bg-[#F7F5FA] py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#EAE2F0] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Transparent Base Practice</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold text-[#11081A]">
              One studio base, clear regional support
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4C3D5E]">
              To remain transparent and keep development investments focused on
              your website rather than unused regional offices, my verified
              workspace operates from{" "}
              <strong className="font-semibold text-[#11081A]">
                {portfolioData.personal.location}
              </strong>
              . Clients across Perinthalmanna, Malappuram, and Palakkad benefit
              from quick corridor consultations and structured remote reviews.
            </p>
          </div>

          <div className="rounded-2xl border border-[#EAE2F0] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7A00B8]">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>Full Coverage Directory</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold text-[#11081A]">
              Serving wider Kerala, India & GCC clients remotely
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4C3D5E]">
              {LOCATION_SERVICE_COVERAGE.map((region) => (
                <li
                  key={region.name}
                  className="rounded-xl border border-[#EAE2F0] bg-[#FAF8FC] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#11081A]">
                      {region.name}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#7A00B8]">
                      {region.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5A4B6C]">{region.note}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton
                href="/contact"
                onClick={() =>
                  trackEvent("consultation_click", {
                    service: "locations_directory",
                    location: "locations_index",
                  })
                }
                variant="primary"
                size="md"
              >
                <span>Start a Project Inquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <TransitionLink
                href="/services"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-semibold text-[#7A00B8] hover:underline"
              >
                <span>View Specialist Services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
