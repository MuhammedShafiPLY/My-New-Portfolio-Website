import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolioData";
import { locationLandingPages } from "@/data/locationLandingPages";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-10T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/locations`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = portfolioData.projects.map(
    (project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: project.featured ? 0.8 : 0.7,
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = portfolioData.blogs.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.publishedAt}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const serviceLandingRoutes: MetadataRoute.Sitemap = serviceLandingPages.map(
    (service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  const locationLandingRoutes: MetadataRoute.Sitemap =
    locationLandingPages.map((location) => ({
      url: `${SITE_URL}/locations/${location.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    }));

  return [
    ...staticRoutes,
    ...serviceLandingRoutes,
    ...locationLandingRoutes,
    ...projectRoutes,
    ...blogRoutes,
  ];
}
