import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolioData";
import {
  getServiceLandingBySlug,
  serviceLandingPages,
} from "@/data/serviceLandingPages";
import { ServiceLandingClient } from "@/components/pages/ServiceLandingClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildServiceLandingSchema } from "@/lib/seo";

interface ServiceLandingRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return serviceLandingPages.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceLandingRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const landing = getServiceLandingBySlug(slug);

  if (!landing) {
    return {
      title: "Service Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return buildPageMetadata({
    title: landing.seoTitle,
    description: landing.metaDescription,
    path: `/services/${landing.slug}`,
    keywords: [
      landing.primaryKeyword,
      ...landing.supportingKeywords,
      "Muhammed Shafi Web Developer",
      "Freelance Web Developer Kerala",
    ],
    imageAlt: `${landing.h1} — Muhammed Shafi`,
  });
}

export default async function ServiceLandingPage({
  params,
}: ServiceLandingRouteProps) {
  const { slug } = await params;
  const landing = getServiceLandingBySlug(slug);

  if (!landing) {
    notFound();
  }

  const featuredProjects = landing.featuredProjectSlugs
    .map((projectSlug) =>
      portfolioData.projects.find((p) => p.slug === projectSlug)
    )
    .filter((item): item is (typeof portfolioData.projects)[number] =>
      Boolean(item)
    );

  const resumeSystems = (landing.resumeSystemIds ?? [])
    .map((id) => portfolioData.resumeProjects.find((rp) => rp.id === id))
    .filter((item): item is (typeof portfolioData.resumeProjects)[number] =>
      Boolean(item)
    );

  const relatedServices = landing.relatedServiceSlugs
    .map((relSlug) => getServiceLandingBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedBlogs = landing.relatedBlogSlugs
    .map((blogSlug) => portfolioData.blogs.find((b) => b.slug === blogSlug))
    .filter((item): item is (typeof portfolioData.blogs)[number] =>
      Boolean(item)
    );

  return (
    <>
      <JsonLd
        id="service-landing-schema"
        data={buildServiceLandingSchema(landing)}
      />
      <ServiceLandingClient
        landing={landing}
        featuredProjects={featuredProjects}
        resumeSystems={resumeSystems}
        relatedServices={relatedServices}
        relatedBlogs={relatedBlogs}
      />
    </>
  );
}
