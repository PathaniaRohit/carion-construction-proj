import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CallToAction from "@/components/sections/CallToAction";
import IntroSection from "@/components/sections/IntroSection";
import NextProject from "@/components/sections/NextProject";
import PageHero from "@/components/sections/PageHero";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { projectDetails } from "@/data/projectDetails";

const count = (n: number) => String(n).padStart(2, "0");
const total = count(projectDetails.length);

// Every slug is prerendered; the whole page depends on it
export const instant = false;

export function generateStaticParams() {
  return projectDetails.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projectDetails.find((p) => p.slug === slug);
  return project ? { title: project.name, description: project.overview } : {};
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projectDetails.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();

  const project = projectDetails[index];
  const nextIndex = (index + 1) % projectDetails.length;

  return (
    <>
      <PageHero
        title={project.title}
        image={project.hero}
        mobileImage={project.heroMobile}
        alt={project.name}
        meta={[
          `${count(index + 1)} / ${total}`,
          project.type,
          project.district,
          `/${project.city}`,
          `(${project.year})`,
        ]}
      />
      <IntroSection label="Overview" text={project.overview} />
      <ProjectGallery project={project} />
      <NextProject
        project={projectDetails[nextIndex]}
        number={count(nextIndex + 1)}
        total={total}
      />
      <CallToAction />
    </>
  );
}
