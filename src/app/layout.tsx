import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolioData";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  buildGlobalEntityGraph,
  seoKeywords,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { TransitionProvider } from "@/components/providers/TransitionProvider";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-jakarta",
  display: "optional",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter",
  display: "optional",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains-mono",
  display: "optional",
});

const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const bingSiteVerification = process.env.BING_SITE_VERIFICATION?.trim();

const verificationMetadata: Metadata["verification"] | undefined =
  googleSiteVerification || bingSiteVerification
    ? {
        ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
        ...(bingSiteVerification
          ? { other: { "msvalidate.01": bingSiteVerification } }
          : {}),
      }
    : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(verificationMetadata ? { verification: verificationMetadata } : {}),
  title: {
    default: `${portfolioData.personal.name} | Full Stack Web Developer in Kerala`,
    template: `%s | ${portfolioData.personal.name}`,
  },
  description:
    "Expert freelance web developer in Kerala specializing in React.js, Next.js, MERN stack, WordPress & SEO-ready websites from Pattambi, Palakkad & Malappuram.",
  keywords: seoKeywords,
  authors: [{ name: portfolioData.personal.name, url: SITE_URL }],
  creator: portfolioData.personal.name,
  publisher: portfolioData.personal.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: `${portfolioData.personal.name} | Full Stack Web Developer in Kerala`,
    description:
      "Expert freelance web developer in Kerala specializing in React.js, Next.js, MERN stack, WordPress & SEO-ready websites.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 916,
        height: 663,
        alt: `${portfolioData.personal.name} — Full Stack Web Developer in Kerala`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.personal.name} | Full Stack Web Developer in Kerala`,
    description:
      "Expert freelance web developer in Kerala specializing in React.js, Next.js, MERN stack, WordPress & SEO-ready websites.",
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/Logo/icon.png", type: "image/png" },
    ],
    shortcut: "/Logo/icon.png",
    apple: "/Logo/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#2D3748] antialiased selection:bg-[#AE00FF] selection:text-white">
        <JsonLd id="global-schema" data={buildGlobalEntityGraph()} />
        <SmoothScrollProvider>
          <TransitionProvider>
            <ScrollProgressBar />
            <Navbar />
            <main className="relative min-h-screen">{children}</main>
            <Footer />
            <GoogleAnalytics />
          </TransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
