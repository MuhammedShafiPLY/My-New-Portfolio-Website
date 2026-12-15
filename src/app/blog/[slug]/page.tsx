import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolioData";
import { BlogPostClient } from "@/components/pages/BlogPostClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  absoluteUrl,
  buildBlogPostSchema,
  buildPageMetadata,
} from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioData.blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = portfolioData.blogs.find((b) => b.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return buildPageMetadata({
    title: post.seoTitle ?? `${post.title} | Muhammed Shafi`,
    description: post.metaDescription ?? post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    keywords: [
      ...(post.primaryKeyword ? [post.primaryKeyword] : []),
      ...(post.secondaryKeywords ?? []),
      ...post.tags,
      post.category,
      "Muhammed Shafi Web Developer",
      "Web Developer in Kerala",
    ],
    imageUrl: post.featuredImage?.url,
    imageAlt: post.featuredImage?.alt ?? `${post.title} — Article by Muhammed Shafi`,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = portfolioData.blogs.find((b) => b.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedServices = portfolioData.services.filter((s) =>
    post.relatedServiceIds.includes(s.id)
  );
  const relatedProjects = portfolioData.projects.filter((p) =>
    post.relatedProjectSlugs.includes(p.slug)
  );
  const otherPosts = post.relatedBlogSlugs?.length
    ? portfolioData.blogs.filter((b) => post.relatedBlogSlugs?.includes(b.slug))
    : portfolioData.blogs.filter((b) => b.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd id="blog-post-schema" data={buildBlogPostSchema(post)} />
      <BlogPostClient
        post={post}
        canonicalUrl={absoluteUrl(`/blog/${post.slug}`)}
        relatedServices={relatedServices}
        relatedProjects={relatedProjects}
        otherPosts={otherPosts}
      />
    </>
  );
}
