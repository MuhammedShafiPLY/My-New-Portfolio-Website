import type { Metadata } from "next";
import { ServicesClient } from "@/components/pages/ServicesClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildServicesSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "WordPress, Next.js & Full Stack Services | Muhammed Shafi",
  description:
    "Hire a freelance React.js, Next.js & WordPress developer in Kerala for custom websites, WooCommerce stores, UI/UX implementation, REST APIs & technical SEO.",
  path: "/services",
  keywords: [
    "WordPress Developer in Kerala",
    "Next.js Developer Kerala",
    "React.js Developer Kerala",
    "Freelance Web Developer Kerala",
    "Full Stack Web Developer in Kerala",
    "expert freelance web developer in kerala",
  ],
  imageAlt: "Full Stack, WordPress, and Next.js development services by Muhammed Shafi",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd id="services-schema" data={buildServicesSchema()} />
      <ServicesClient />
    </>
  );
}
