import type { Metadata } from "next";

const PRODUCTION_SITE_URL = "https://shafi.zaynlo.com";

/**
 * Resolves the canonical production site URL from NEXT_PUBLIC_SITE_URL.
 * Guards against empty values, invalid URLs, or localhost/loopback hosts so
 * localhost URLs never leak into production metadata, canonicals, or sitemaps.
 */
function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return PRODUCTION_SITE_URL;

  try {
    const normalized =
      raw.startsWith("http://") || raw.startsWith("https://")
        ? raw
        : `https://${raw}`;
    const parsed = new URL(normalized);
    const host = parsed.hostname.toLowerCase();

    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host.endsWith(".local")
    ) {
      return PRODUCTION_SITE_URL;
    }

    return parsed.origin;
  } catch {
    return PRODUCTION_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Muhammed Shafi";
export const DEFAULT_OG_IMAGE = "/images/hero-laptop.png";

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export const seoKeywords = [
  "Muhammed Shafi Web Developer",
  "Full Stack Web Developer in Kerala",
  "Freelance Web Developer Kerala",
  "Web Developer in Kerala",
  "Best Web Developer in Kerala",
  "Expert Freelance Web Developer in Kerala",
  "WordPress Developer in Kerala",
  "Next.js Developer Kerala",
  "React.js Developer Kerala",
  "Website Developer in Pattambi",
  "Web Developer in Malappuram",
  "Web Developer in Perinthalmanna",
  "Web Development Trainer Kerala",
];

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  imageUrl?: string | null;
  imageAlt?: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = seoKeywords,
  imageUrl = DEFAULT_OG_IMAGE,
  imageAlt = "Muhammed Shafi — Full Stack Web Developer in Kerala",
  type = "website",
  absoluteTitle = true,
}: BuildPageMetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const resolvedImage = imageUrl || DEFAULT_OG_IMAGE;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type,
      locale: "en_IN",
      siteName: SITE_NAME,
      url: canonicalPath,
      title,
      description,
      images: [
        {
          url: resolvedImage,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImage],
    },
  };
}
