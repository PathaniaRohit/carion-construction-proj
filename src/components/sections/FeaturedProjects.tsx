import Link from "next/link";
import CropMarks from "@/components/ui/CropMarks";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import RevealImage from "@/components/ui/RevealImage";
import type { Project } from "@/data/projects";
import type { ProjectDetail } from "@/data/projectDetails";

// Shrinking frames, lead card gets a caption
const aspects = ["aspect-[590/410]", "aspect-[390/265]", "aspect-[370/180]"];

type Props = {
  projects: ProjectDetail[];
  lead: Project;
};

export default function FeaturedProjects({ projects, lead }: Props) {
  return (
    <section aria-labelledby="featured-title" className="mx-auto max-w-[1440px] px-5 pt-[100px] pb-[100px] lg:px-[30px] lg:pt-[50px]">
      <Eyebrow>Featured projects</Eyebrow>
      <Reveal as="h2" id="featured-title" className="mt-[22px] text-heading text-ink/80">
        Work we’re proud of.
      </Reveal>

      <ul className="mt-14 grid items-start gap-x-2.5 gap-y-14 md:grid-cols-[590fr_390fr_370fr] lg:mt-[50px] lg:px-[5px]">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="group block">
              <span className={`relative block ${aspects[i]}`}>
                <CropMarks />
                <RevealImage
                  src={project.hero}
                  alt={project.name}
                  sizes="(min-width: 768px) 41vw, 100vw"
                  className="absolute! inset-0"
                  imageClassName="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
                />
              </span>
              {i === 0 && (
                <span className="mt-[19px] block">
                  <span className="flex justify-between gap-4 pr-[54px] text-label font-semibold uppercase">
                    <span className="text-stone">{lead.category}</span>
                    <span className="italic">{lead.city}</span>
                  </span>
                  <span className="mt-[5px] flex justify-between gap-4 text-lead">
                    {lead.name}
                    <span className="italic">({lead.year})</span>
                  </span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
