import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-6xl flex-col items-start justify-center px-5 pt-24 sm:px-8">
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A00B8]">
        404 · Page Not Found
      </span>
      <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.04em] text-[#0A0A0A] sm:text-7xl">
        Outside the grid.
      </h1>
      <p className="mt-4 max-w-md text-base text-[#2D3748]">
        The route you requested doesn&apos;t exist or has been relocated.
      </p>
      <div className="mt-8">
        <MagneticButton href="/" size="lg">
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </MagneticButton>
      </div>
    </div>
  );
}
