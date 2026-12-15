import { portfolioData } from "@/data/portfolioData";
import { locationLandingPages } from "@/data/locationLandingPages";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const { personal, services, experience, education, skillTools, skillGroups, projects, blogs, socials } =
    portfolioData;

  const lines: string[] = [
    `# ${personal.name} — ${personal.role}`,
    "",
    `> ${personal.shortBio} ${personal.heroSubheading}`,
    "",
    `- Canonical Website: ${SITE_URL}`,
    `- Location: ${personal.location}`,
    `- Service Areas: Pattambi, Perinthalmanna, Malappuram, Palakkad, Kerala, India, and Remote Clients Worldwide`,
    `- Email: ${personal.email}`,
    `- Phone / WhatsApp: ${personal.phone}`,
    `- Timezone: ${personal.timezone}`,
    `- Agency: Zaynlo Advertising Agency (Founder & Web Developer)`,
    "",
    "## Key Pages",
    "",
    `- [Home](${absoluteUrl("/")}): Portfolio overview, core stack, featured client builds, FAQ, and contact.`,
    `- [About](${absoluteUrl("/about")}): Experience timeline, Skillmate training background, Zaynlo leadership, education, and resume projects.`,
    `- [Services](${absoluteUrl("/services")}): Full Stack Development, WordPress & WooCommerce, UI/UX Implementation, Responsive Web Design, Technical SEO, and Backend API Integration.`,
    `- [Work & Case Studies](${absoluteUrl("/work")}): Complete archive of ${projects.length} live client websites and technical case studies.`,
    `- [Locations](${absoluteUrl("/locations")}): Local service coverage directory from Pattambi studio base to Malappuram, Perinthalmanna, and Palakkad.`,
    `- [Blog](${absoluteUrl("/blog")}): Articles on 60fps scroll motion, landing page UX architecture, and React/Next.js systems.`,
    `- [Contact](${absoluteUrl("/contact")}): Consultation process, Kerala service areas, direct WhatsApp/email channels, and project inquiry.`,
    "",
    "## Core Services",
    "",
    ...services.map(
      (service) =>
        `- **${service.title}** (${service.timeline}) — ${service.description} Tools: ${service.tools.join(", ")}. URL: ${absoluteUrl(`/services#${service.id}`)}`
    ),
    "",
    "## Specialist Service Landing Pages",
    "",
    ...serviceLandingPages.map(
      (landing) =>
        `- [${landing.shortLabel}](${absoluteUrl(`/services/${landing.slug}`)}): ${landing.metaDescription} Timeline: ${landing.timeline}.`
    ),
    "",
    "## Kerala Service Locations",
    "",
    ...locationLandingPages.map(
      (loc) =>
        `- [Web Developer in ${loc.locationName}](${absoluteUrl(`/locations/${loc.slug}`)}): ${loc.metaDescription} (${loc.districtLabel})`
    ),
    "",
    "## Technical Stack & Expertise",
    "",
    ...skillGroups.map(
      (group) => `- **${group.title}:** ${group.skills.join(", ")}`
    ),
    `- **Core Proficiency Tools:** ${skillTools.map((t) => `${t.name} (${t.proficiency}%)`).join(", ")}`,
    "",
    "## Professional Experience",
    "",
    ...experience.map(
      (exp) =>
        `- **${exp.role} at ${exp.company}** (${exp.period} · ${exp.location}): ${exp.description}`
    ),
    "",
    "## Education",
    "",
    ...education.map(
      (edu) =>
        `- **${edu.title} — ${edu.institution}** (${edu.period}): ${edu.description}`
    ),
    "",
    "## Articles & Technical Writing",
    "",
    ...blogs.map(
      (post) =>
        `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.excerpt} (${post.date})`
    ),
    "",
    `## Portfolio Projects (${projects.length} Case Studies)`,
    "",
    ...projects.map(
      (project) =>
        `- [${project.title}](${absoluteUrl(`/work/${project.slug}`)}) — ${project.category} (${project.year}) | Stack: ${project.techStack.join(", ")}${project.liveUrl ? ` | Live: ${project.liveUrl}` : ""}: ${project.summary}`
    ),
    "",
    "## Verified Profiles",
    "",
    ...socials.map((s) => `- ${s.name} (${s.handle}): ${s.url}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
