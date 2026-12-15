import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationLandingClient } from "@/components/pages/LocationLandingClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { portfolioData } from "@/data/portfolioData";
import {
  getLocationLandingBySlug,
  locationLandingPages,
} from "@/data/locationLandingPages";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import {
  buildLocationLandingSchema,
  buildPageMetadata,
} from "@/lib/seo";

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locationLandingPages.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationLandingBySlug(slug);

  if (!location) {
    return {
      title: "Location Not Found",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: location.seoTitle,
    description: location.metaDescription,
    path: `/locations/${location.slug}`,
    keywords: [location.primaryKeyword, ...location.supportingKeywords],
    absoluteTitle: true,
  });
}

export default async function LocationSlugPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = getLocationLandingBySlug(slug);

  if (!location) {
    notFound();
  }

  const featuredProjects = location.featuredProjectSlugs
    .map((projectSlug) =>
      portfolioData.projects.find((item) => item.slug === projectSlug)
    )
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const resumeSystems = portfolioData.resumeProjects.filter((item) =>
    location.resumeSystemIds.includes(item.id)
  );

  const relatedServices = serviceLandingPages.filter((svc) =>
    location.availableServices.some((item) => item.serviceSlug === svc.slug)
  );

  const relatedLocations = locationLandingPages.filter((loc) =>
    location.relatedRegionalSlugs.includes(loc.slug)
  );

  const relatedBlogs = portfolioData.blogs.filter((post) =>
    location.relatedBlogSlugs.includes(post.slug)
  );

  return (
    <>
      <JsonLd
        id={`location-schema-${location.slug}`}
        data={buildLocationLandingSchema(location)}
      />
      <LocationLandingClient
        location={location}
        featuredProjects={featuredProjects}
        resumeSystems={resumeSystems}
        relatedServices={relatedServices}
        relatedLocations={relatedLocations}
        relatedBlogs={relatedBlogs}
      />
    </>
  );
}
