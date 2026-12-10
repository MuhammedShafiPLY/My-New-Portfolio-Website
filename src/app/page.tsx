import type { Metadata } from "next";
import { HomeClient } from "@/components/pages/HomeClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildHomeSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Muhammed Shafi | Full Stack Web Developer in Kerala",
  description:
    "Expert freelance web developer in Kerala specializing in React.js, Next.js, MERN stack, WordPress & SEO-ready websites from Pattambi, Palakkad & Malappuram.",
  path: "/",
  keywords: [
    "Muhammed Shafi Web Developer",
    "expert freelance web developer in kerala",
    "Web Developer in Kerala",
    "best Web Developer in Kerala",
    "Full Stack Web Developer in Kerala",
    "Freelance Web Developer Kerala",
    "WordPress Developer in Kerala",
    "Next.js Developer Kerala",
    "React.js Developer Kerala",
  ],
  imageAlt: "Muhammed Shafi — Full Stack Web Developer in Kerala portfolio showcase",
});

export default function HomePage() {
  return (
    <>
      <JsonLd id="home-schema" data={buildHomeSchema()} />
      <HomeClient />
    </>
  );
}
