import type { Metadata } from "next";
import { ContactClient } from "@/components/pages/ContactClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildContactSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Hire a Website Developer in Pattambi & Malappuram | Shafi",
  description:
    "Contact Muhammed Shafi, freelance website developer in Pattambi, Perinthalmanna & Malappuram, Kerala, for MERN stack apps, WordPress, and SEO builds.",
  path: "/contact",
  keywords: [
    "Website Developer in Pattambi",
    "Web Developer in malappuram",
    "Web Developer in perinthalmanna",
    "Freelance Web Developer Kerala",
    "expert freelance web developer in kerala",
    "Muhammed Shafi Web Developer",
  ],
  imageAlt: "Contact Muhammed Shafi — Web Developer in Pattambi & Malappuram, Kerala",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd id="contact-schema" data={buildContactSchema()} />
      <ContactClient />
    </>
  );
}
