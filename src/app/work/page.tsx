import type { Metadata } from "next";
import { WorkClient } from "@/components/pages/WorkClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWorkSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Development Portfolio & Case Studies | Muhammed Shafi",
  description:
    "Explore 28 live WordPress, WooCommerce, React.js & Next.js websites built by Muhammed Shafi — freelance web developer in Kerala for clients worldwide.",
  path: "/work",
  keywords: [
    "Muhammed Shafi Web Developer",
    "best Web Developer in Kerala",
    "WordPress Developer in Kerala",
    "Next.js Developer Kerala",
    "React.js Developer Kerala",
    "Web Developer in Kerala",
  ],
  imageUrl: "/images/projects/advozodigital.webp",
  imageAlt: "Selected client websites built by Muhammed Shafi",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd id="work-schema" data={buildWorkSchema()} />
      <WorkClient />
    </>
  );
}
