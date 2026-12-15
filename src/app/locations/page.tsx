import React from "react";
import { LocationsIndexClient } from "@/components/pages/LocationsIndexClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildLocationDirectorySchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Web Development Service Locations in Kerala | Muhammed Shafi",
  description:
    "Explore dedicated local web development service guides for Pattambi, Malappuram (including Perinthalmanna corridor), and Palakkad—plus remote delivery across Kerala and India.",
  path: "/locations",
  keywords: [
    "Web Developer in Pattambi",
    "Web Developer in Malappuram",
    "Web Developer in Palakkad",
    "Web Developer in Perinthalmanna",
    "Freelance Web Developer Kerala",
  ],
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd id="locations-index-schema" data={buildLocationDirectorySchema()} />
      <LocationsIndexClient />
    </>
  );
}
