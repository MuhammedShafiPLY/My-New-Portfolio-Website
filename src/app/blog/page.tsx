import type { Metadata } from "next";
import { BlogIndexClient } from "@/components/pages/BlogIndexClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBlogIndexSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Development & UI/UX Blog | Muhammed Shafi",
  description:
    "Read practical articles on 60fps scroll choreography, editorial landing page UX, React/Next.js architecture, and SEO-friendly builds by Muhammed Shafi.",
  path: "/blog",
  keywords: [
    "Muhammed Shafi Web Developer",
    "Next.js Developer Kerala",
    "React.js Developer Kerala",
    "Web Development Trainer Kerala",
    "SEO-friendly website development Kerala",
  ],
  imageAlt: "Web engineering and UI/UX articles by Muhammed Shafi",
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd id="blog-index-schema" data={buildBlogIndexSchema()} />
      <BlogIndexClient />
    </>
  );
}
