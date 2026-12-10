import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolioData";
import { CaseStudyClient } from "@/components/pages/CaseStudyClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildCaseStudySchema, buildPageMetadata } from "@/lib/seo";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description =
    project.summary.length > 160
      ? `${project.summary.slice(0, 157).trimEnd()}...`
      : project.summary;

  return buildPageMetadata({
    title: `${project.title} — ${project.category} Project | Muhammed Shafi`,
    description,
    path: `/work/${project.slug}`,
    type: "article",
    keywords: [
      project.title,
      project.category,
      ...project.techStack,
      ...project.tags,
      "Muhammed Shafi Web Developer",
      "Web Developer in Kerala",
    ],
    imageUrl: project.imageUrl,
    imageAlt: `${project.title} — ${project.category} project by Muhammed Shafi`,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const currentIndex = portfolioData.projects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = portfolioData.projects[currentIndex];
  const nextProject =
    portfolioData.projects[(currentIndex + 1) % portfolioData.projects.length];

  return (
    <>
      <JsonLd id="case-study-schema" data={buildCaseStudySchema(project)} />
      <CaseStudyClient project={project} nextProject={nextProject} />
    </>
  );
}
