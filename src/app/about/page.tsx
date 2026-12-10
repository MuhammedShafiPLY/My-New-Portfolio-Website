import type { Metadata } from "next";
import { AboutClient } from "@/components/pages/AboutClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAboutSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Muhammed Shafi | Web Development Trainer Kerala",
  description:
    "Meet Muhammed Shafi — Full Stack Web Developer in Kerala, Web Development Trainer, and Founder of Zaynlo Advertising Agency in Pattambi.",
  path: "/about",
  keywords: [
    "Muhammed Shafi Web Developer",
    "Web Development Trainer Kerala",
    "Full Stack Web Developer in Kerala",
    "Website Developer in Pattambi",
    "Zaynlo Advertising Agency",
    "MERN Stack Developer Kerala",
  ],
  imageUrl: "/images/image.webp",
  imageAlt: "Muhammed Shafi — Full Stack Web Developer and Trainer in Kerala",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd id="about-schema" data={buildAboutSchema()} />
      <AboutClient />
    </>
  );
}
