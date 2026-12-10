import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Protect backend API endpoints while keeping Next.js /_next/static JS, CSS, and images crawlable for rendering
const PRIVATE_DISALLOW = ["/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_DISALLOW,
      },
      // Search & AI Search Discovery Crawlers (explicitly permitted for indexing and rendering)
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "PerplexityBot",
          "Claude-SearchBot",
        ],
        allow: "/",
        disallow: PRIVATE_DISALLOW,
      },
      // AI Model Training Crawlers (separated from search indexing per official docs)
      {
        userAgent: ["GPTBot", "ClaudeBot", "Google-Extended"],
        disallow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
