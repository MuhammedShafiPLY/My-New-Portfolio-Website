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

export function getProjectCaseStudyDetails(
  project: ProjectItem
): DerivedCaseStudyDetails {
  const industryLabel = project.tags.join(" · ");

  const techFeatures = project.techStack
    .map((tech) => FEATURE_BY_TECH[tech])
    .filter((item): item is string => Boolean(item));

  const featuresImplemented = Array.from(
    new Set([
      ...techFeatures,
      `Responsive multi-device layout tested across mobile, tablet, and desktop viewports for ${project.client}.`,
      `Clear ${project.category.toLowerCase()} information hierarchy guiding visitors directly toward client inquiries or live actions.`,
    ])
  ).slice(0, 5);

  const developmentProcess = [
    `Discovery & Scope: Mapped ${project.client} business goals, target audience expectations, and required ${project.tags.join(", ").toLowerCase()} sections.`,
    `UI & Architecture: Structured typography, color discipline, and reusable ${project.techStack.join(" + ")} templates.`,
    `Build, QA & Launch: Implemented responsive components, verified mobile navigation and links, and deployed to production.`,
  ];

  return {
    industryLabel,
    featuresImplemented,
    developmentProcess,
    relatedServices: getRelatedServicesForProject(project),
  };
}
