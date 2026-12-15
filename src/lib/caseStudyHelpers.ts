import {
  portfolioData,
  type ProjectItem,
  type ServiceItem,
} from "@/data/portfolioData";

export interface DerivedCaseStudyDetails {
  industryLabel: string;
  featuresImplemented: string[];
  developmentProcess: string[];
  relatedServices: ServiceItem[];
}

const FEATURE_BY_TECH: Record<string, string> = {
  WordPress:
    "Custom WordPress theme structure with maintainable CMS editing blocks for non-technical teams.",
  Elementor:
    "Modular Elementor layout components enabling rapid campaign and landing-page updates.",
  WooCommerce:
    "Structured WooCommerce storefront, category filtering, product detail views, and streamlined checkout.",
  React:
    "Reusable React UI component architecture with clean state management and responsive styling.",
  "Tailwind CSS":
    "Utility-first responsive grid and design-token system calibrated across mobile, tablet, and desktop breakpoints.",
  "Framer Motion":
    "GPU-composited motion transitions respecting prefers-reduced-motion accessibility settings.",
  "WhatsApp API":
    "Direct product and service WhatsApp inquiry triggers connecting visitors straight to sales teams.",
  SEO:
    "Clean heading hierarchy, indexable page structure, metadata fundamentals, and mobile-ready templates.",
  "Technical SEO":
    "Crawlable semantic HTML markup, structured metadata, and speed-focused asset delivery.",
  "Speed Optimization":
    "Lean asset loading and optimized layout hierarchy to keep above-the-fold rendering fast.",
  Performance:
    "Frontend payload discipline and responsive media sizing tailored for fast mobile access.",
  "Lead Forms":
    "Conversion-oriented inquiry capture forms placed cleanly alongside program and service highlights.",
};

export function getRelatedServicesForProject(
  project: ProjectItem
): ServiceItem[] {
  const stackText = [
    project.category,
    project.role,
    ...project.tags,
    ...project.techStack,
  ]
    .join(" ")
    .toLowerCase();

  const pickedIds: string[] = [];

  if (
    stackText.includes("react") ||
    stackText.includes("next") ||
    stackText.includes("vite") ||
    stackText.includes("full stack")
  ) {
    pickedIds.push("service-01");
  }

  if (
    stackText.includes("wordpress") ||
    stackText.includes("woocommerce") ||
    stackText.includes("elementor")
  ) {
    pickedIds.push("service-02");
  }

  if (
    stackText.includes("ui") ||
    stackText.includes("design") ||
    stackText.includes("agency") ||
    stackText.includes("corporate")
  ) {
    pickedIds.push("service-03");
  }

  if (stackText.includes("seo") || stackText.includes("performance")) {
    pickedIds.push("service-05");
  }

  if (stackText.includes("api") || stackText.includes("whatsapp")) {
    pickedIds.push("service-06");
  }

  if (!pickedIds.includes("service-04")) {
    pickedIds.push("service-04");
  }

  return portfolioData.services
    .filter((service) => pickedIds.includes(service.id))
    .slice(0, 3);
}

export function getRelatedProjectsForService(
  service: ServiceItem
): ProjectItem[] {
  const serviceMatches = portfolioData.projects.filter((project) =>
    getRelatedServicesForProject(project).some((s) => s.id === service.id)
  );

  const featuredFirst = [
    ...serviceMatches.filter((p) => p.featured),
    ...serviceMatches.filter((p) => !p.featured),
  ];

  return featuredFirst.slice(0, 3);
}

export function getSpecialistServiceLinksForProject(project: ProjectItem): {
  slug: string;
  label: string;
}[] {
  const stackText = [
    project.category,
    project.role,
    ...project.tags,
    ...project.techStack,
  ]
    .join(" ")
    .toLowerCase();

  const links: { slug: string; label: string }[] = [];

  if (stackText.includes("woocommerce") || project.category === "E-Commerce") {
    links.push({
      slug: "ecommerce-development",
      label: "eCommerce Development",
    });
  }
  if (stackText.includes("wordpress") || stackText.includes("elementor")) {
    links.push({
      slug: "wordpress-development",
      label: "WordPress Development",
    });
  }
  if (
    stackText.includes("react") ||
    stackText.includes("next") ||
    stackText.includes("vite") ||
    stackText.includes("framer")
  ) {
    links.push({
      slug: "nextjs-development",
      label: "Next.js & React Development",
    });
  }
  if (
    stackText.includes("full stack") ||
    stackText.includes("api") ||
    stackText.includes("node") ||
    stackText.includes("whatsapp")
  ) {
    links.push({
      slug: "full-stack-development",
      label: "Full Stack & MERN Development",
    });
  }
  if (stackText.includes("seo") || stackText.includes("speed")) {
    links.push({
      slug: "seo",
      label: "Technical SEO & Performance",
    });
  }
  if (
    stackText.includes("crm") ||
    stackText.includes("automation") ||
    stackText.includes("dashboard")
  ) {
    links.push({
      slug: "software-development",
      label: "Custom Software & CRM",
    });
  }

  return links.length > 0
    ? links.slice(0, 3)
    : [{ slug: "wordpress-development", label: "WordPress Development" }];
}

export function getProjectCaseStudyDetails(
  project: ProjectItem
): DerivedCaseStudyDetails {
  const industryLabel = project.tags.join(" · ");

  const techFeatures = project.techStack
    .map((tech) => FEATURE_BY_TECH[tech])
    .filter((item): item is string => Boolean(item));

  const featuresImplemented = Array.from(
    new Set([
      `${project.role}: ${project.caseStudy.solution}`,
      ...techFeatures,
      `Responsive multi-device layout tested across mobile, tablet, and desktop viewports for ${project.client}.`,
      `Clear ${project.category.toLowerCase()} information hierarchy built for ${project.tags.join(" & ")} audience expectations.`,
    ])
  ).slice(0, 6);

  const developmentProcess = [
    `Discovery & Business Objective (${project.client}): ${project.summary}`,
    `Challenge Addressed: ${project.caseStudy.challenge}`,
    `UI & Engineering Architecture: Structured ${project.techStack.join(" + ")} templates tailored for ${project.tags.join(", ").toLowerCase()} workflows.`,
    `QA, SEO & Launch: Verified responsive breakpoints, semantic headings, metadata, and production deployment${project.liveUrl ? ` (${project.liveUrl})` : ""}.`,
  ];

  return {
    industryLabel,
    featuresImplemented,
    developmentProcess,
    relatedServices: getRelatedServicesForProject(project),
  };
}
