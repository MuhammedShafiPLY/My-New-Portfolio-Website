import {
  portfolioData,
  type BlogPostItem,
  type ProjectItem,
} from "@/data/portfolioData";
import {
  locationLandingPages,
  type LocationLandingPageData,
} from "@/data/locationLandingPages";
import type { ServiceLandingPageData } from "@/data/serviceLandingPages";
import { SITE_NAME, SITE_URL, absoluteUrl } from "./config";

export type JsonLdValue = Record<string, unknown>;

export const SCHEMA_IDS = {
  person: `${SITE_URL}/#person`,
  agency: `${SITE_URL}/#zaynlo-agency`,
  website: `${SITE_URL}/#website`,
  professionalService: `${SITE_URL}/#professional-service`,
  serviceCatalog: `${SITE_URL}/#services-catalog`,
} as const;

const SERVICE_AREAS = [
  { "@type": "AdministrativeArea", name: "Kerala" },
  { "@type": "City", name: "Pattambi" },
  { "@type": "AdministrativeArea", name: "Palakkad" },
  { "@type": "AdministrativeArea", name: "Malappuram" },
  { "@type": "City", name: "Perinthalmanna" },
  { "@type": "Country", name: "India" },
  { "@type": "Place", name: "Remote Worldwide" },
];

export interface BreadcrumbItemInput {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItemInput[]): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildGlobalEntityGraph(): JsonLdValue {
  const knowsAbout = Array.from(
    new Set([
      ...portfolioData.skillTools.map((tool) => tool.name),
      "Next.js",
      "MERN Stack",
      "WooCommerce",
      "Elementor",
      "REST APIs",
      "Technical SEO",
      "UI/UX Implementation",
      "Responsive Web Design",
      "Web Development Training",
    ])
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": SCHEMA_IDS.person,
        name: portfolioData.personal.name,
        alternateName: "Muhammed Shafi Web Developer",
        jobTitle: portfolioData.personal.role,
        url: SITE_URL,
        image: absoluteUrl("/images/image.webp"),
        description: portfolioData.personal.shortBio,
        email: `mailto:${portfolioData.personal.email}`,
        telephone: portfolioData.personal.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pattambi",
          addressRegion: "Kerala",
          postalCode: "679307",
          addressCountry: "IN",
        },
        homeLocation: {
          "@type": "Place",
          name: "Pattambi, Kerala, India",
        },
        founder: { "@id": SCHEMA_IDS.agency },
        worksFor: { "@id": SCHEMA_IDS.agency },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "Addon Career Platform Pvt. Ltd.",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "University of Calicut",
          },
        ],
        hasOccupation: [
          { "@type": "Occupation", name: "Full Stack Web Developer" },
          { "@type": "Occupation", name: "Web Development Trainer" },
        ],
        knowsAbout,
        knowsLanguage: portfolioData.languages,
        sameAs: portfolioData.socials.map((s) => s.url),
      },
      {
        "@type": "Organization",
        "@id": SCHEMA_IDS.agency,
        name: "Zaynlo Advertising Agency",
        founder: { "@id": SCHEMA_IDS.person },
        location: {
          "@type": "Place",
          name: "Kerala, India",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": SCHEMA_IDS.professionalService,
        name: "Muhammed Shafi — Full Stack & WordPress Web Development",
        url: SITE_URL,
        image: absoluteUrl("/images/hero-laptop.png"),
        description: portfolioData.personal.heroSubheading,
        email: portfolioData.personal.email,
        telephone: portfolioData.personal.phone,
        founder: { "@id": SCHEMA_IDS.person },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pattambi",
          addressRegion: "Kerala",
          postalCode: "679307",
          addressCountry: "IN",
        },
        areaServed: SERVICE_AREAS,
        hasOfferCatalog: { "@id": SCHEMA_IDS.serviceCatalog },
      },
      {
        "@type": "WebSite",
        "@id": SCHEMA_IDS.website,
        name: SITE_NAME,
        url: SITE_URL,
        description: portfolioData.personal.heroSubheading,
        inLanguage: "en-IN",
        publisher: { "@id": SCHEMA_IDS.person },
        creator: { "@id": SCHEMA_IDS.person },
      },
      {
        "@type": "OfferCatalog",
        "@id": SCHEMA_IDS.serviceCatalog,
        name: "Web Development & Technical SEO Services",
        itemListElement: portfolioData.services.map((service) => ({
          "@type": "Service",
          "@id": `${SITE_URL}/services#${service.id}`,
          name: service.title,
          serviceType: service.tools.join(", "),
          description: service.description,
          url: absoluteUrl("/services"),
          provider: { "@id": SCHEMA_IDS.person },
          areaServed: SERVICE_AREAS,
        })),
      },
    ],
  };
}

export function buildHomeSchema(): JsonLdValue {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Muhammed Shafi | Full Stack Web Developer in Kerala",
        description:
          "Expert freelance web developer in Kerala specializing in React.js, Next.js, MERN stack, WordPress & SEO-ready websites from Pattambi, Palakkad & Malappuram.",
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": SCHEMA_IDS.person },
        mainEntity: { "@id": SCHEMA_IDS.person },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: portfolioData.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildAboutSchema(): JsonLdValue {
  const url = absoluteUrl("/about");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#webpage`,
        url,
        name: "About Muhammed Shafi | Web Development Trainer Kerala",
        description:
          "Meet Muhammed Shafi — Full Stack Web Developer in Kerala, Web Development Trainer, and Founder of Zaynlo Advertising Agency in Pattambi.",
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": SCHEMA_IDS.person },
        mainEntity: { "@id": SCHEMA_IDS.person },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };
}

export function buildServicesSchema(): JsonLdValue {
  const url = absoluteUrl("/services");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "WordPress, Next.js & Full Stack Services | Muhammed Shafi",
        description:
          "Hire a freelance React.js, Next.js & WordPress developer in Kerala for custom websites, WooCommerce stores, UI/UX implementation, REST APIs & technical SEO.",
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": SCHEMA_IDS.professionalService },
        mainEntity: { "@id": SCHEMA_IDS.serviceCatalog },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
  };
}

export function buildWorkSchema(): JsonLdValue {
  const url = absoluteUrl("/work");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Web Development Portfolio & Case Studies | Muhammed Shafi",
        description:
          "Explore 28 live WordPress, WooCommerce, React.js & Next.js websites built by Muhammed Shafi — freelance web developer in Kerala for clients worldwide.",
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": SCHEMA_IDS.person },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: portfolioData.projects.length,
          itemListElement: portfolioData.projects.map((project, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: absoluteUrl(`/work/${project.slug}`),
            name: project.title,
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
      ]),
    ],
  };
}

export function buildContactSchema(): JsonLdValue {
  const url = absoluteUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: "Hire a Website Developer in Pattambi & Malappuram | Shafi",
        description:
          "Contact Muhammed Shafi, freelance website developer in Pattambi, Perinthalmanna & Malappuram, Kerala, for MERN stack apps, WordPress, and SEO builds.",
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": SCHEMA_IDS.professionalService },
        mainEntity: { "@id": SCHEMA_IDS.person },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  };
}

export function buildCaseStudySchema(project: ProjectItem): JsonLdValue {
  const url = absoluteUrl(`/work/${project.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${project.title} — ${project.category} Project | Muhammed Shafi`,
        description: project.summary,
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        mainEntity: { "@id": `${url}#creative-work` },
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#creative-work`,
        name: project.title,
        description: project.summary,
        url,
        ...(project.imageUrl ? { image: absoluteUrl(project.imageUrl) } : {}),
        creator: { "@id": SCHEMA_IDS.person },
        genre: project.category,
        keywords: project.techStack.join(", "),
        datePublished: project.year,
        ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
        { name: project.title, path: `/work/${project.slug}` },
      ]),
    ],
  };
}

export function buildBlogIndexSchema(): JsonLdValue {
  const url = absoluteUrl("/blog");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Web Engineering & UI/UX Blog | Muhammed Shafi",
        description:
          "Practical articles on 60fps scroll choreography, editorial landing page UX, React/Next.js architecture, and SEO-friendly web builds in Kerala.",
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": SCHEMA_IDS.person },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: portfolioData.blogs.length,
          itemListElement: portfolioData.blogs.map((post, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: absoluteUrl(`/blog/${post.slug}`),
            name: post.title,
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]),
    ],
  };
}

export function buildBlogPostSchema(post: BlogPostItem): JsonLdValue {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const wordCount = [
    post.excerpt,
    post.directAnswer?.heading ?? "",
    post.directAnswer?.answer ?? "",
    ...post.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bullets ?? []),
      ...(s.subsections ?? []).flatMap((sub) => [sub.heading, ...sub.paragraphs]),
    ]),
    ...post.keyTakeaways,
    ...(post.faqs ?? []).flatMap((f) => [f.question, f.answer]),
  ]
    .join(" ")
    .trim()
    .split(/\s+/).length;

  const description = post.metaDescription ?? post.excerpt;
  const imageUrl = absoluteUrl(post.featuredImage?.url ?? "/images/hero-laptop.webp");
  const dateModified = post.modifiedAt ?? post.publishedAt;

  const graph: JsonLdValue[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: post.seoTitle ?? `${post.title} | Muhammed Shafi`,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": SCHEMA_IDS.website },
      mainEntity: { "@id": `${url}#article` },
    },
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description,
      url,
      mainEntityOfPage: { "@id": `${url}#webpage` },
      image: imageUrl,
      articleSection: post.category,
      keywords: (
        post.secondaryKeywords
          ? [post.primaryKeyword, ...post.secondaryKeywords, ...post.tags]
          : post.tags
      )
        .filter(Boolean)
        .join(", "),
      wordCount,
      datePublished: post.publishedAt,
      dateModified,
      inLanguage: "en-IN",
      author: { "@id": SCHEMA_IDS.person },
      publisher: { "@id": SCHEMA_IDS.person },
    },
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ];

  if (post.faqs && post.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildServiceLandingSchema(
  landing: ServiceLandingPageData
): JsonLdValue {
  const url = absoluteUrl(`/services/${landing.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: landing.seoTitle,
        description: landing.metaDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": `${url}#service` },
        mainEntity: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: landing.shortLabel,
        alternateName: landing.primaryKeyword,
        serviceType: landing.technologies.join(", "),
        description: landing.metaDescription,
        url,
        provider: { "@id": SCHEMA_IDS.person },
        areaServed: SERVICE_AREAS,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${landing.shortLabel} Offerings`,
          itemListElement: landing.offerings.map((offering) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: offering.title,
              description: offering.description,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: landing.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: landing.shortLabel, path: `/services/${landing.slug}` },
      ]),
    ],
  };
}

export function buildLocationDirectorySchema(): JsonLdValue {
  const url = absoluteUrl("/locations");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Service Areas Across Kerala | Muhammed Shafi",
        description:
          "Verified local web development service coverage from Pattambi studio base to Malappuram, Perinthalmanna, Palakkad, Kerala, India, and remote clients worldwide.",
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": SCHEMA_IDS.professionalService },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: locationLandingPages.length,
          itemListElement: locationLandingPages.map((loc, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: absoluteUrl(`/locations/${loc.slug}`),
            name: loc.h1,
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Locations", path: "/locations" },
      ]),
    ],
  };
}

export function buildLocationLandingSchema(
  location: LocationLandingPageData
): JsonLdValue {
  const url = absoluteUrl(`/locations/${location.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: location.seoTitle,
        description: location.metaDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": `${url}#service` },
        mainEntity: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Web Development Services in ${location.locationName}`,
        alternateName: location.primaryKeyword,
        serviceType: "Full Stack Web Development, WordPress, WooCommerce & Next.js",
        description: location.metaDescription,
        url,
        provider: { "@id": SCHEMA_IDS.person },
        brand: { "@id": SCHEMA_IDS.professionalService },
        areaServed: location.areaServedEntities.map((area) => ({
          "@type": area.type,
          name: area.name,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${location.locationName} Web Development Offerings`,
          itemListElement: location.availableServices.map((item) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: item.title,
              description: item.summary,
              url: absoluteUrl(`/services/${item.serviceSlug}`),
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: location.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Locations", path: "/locations" },
        { name: location.shortLabel, path: `/locations/${location.slug}` },
      ]),
    ],
  };
}
