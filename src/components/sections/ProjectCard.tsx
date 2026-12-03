"use client";

import CropMarks from "@/components/ui/CropMarks";
import CursorLabel from "@/components/ui/CursorLabel";
import Reveal from "@/components/ui/Reveal";
import RevealImage from "@/components/ui/RevealImage";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  className?: string;
  aspect: string;
  sizes: string;
  onOpen: () => void;
};

export default function ProjectCard({
  project,
  className = "",
  aspect,
  sizes,
  onOpen,
}: Props) {
  return (
    <article className={className}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Quick view: ${project.name}`}
        className={`group relative block w-full text-left pointer-fine:cursor-none ${aspect}`}
      >
        <CropMarks />
        <RevealImage
          src={project.image}
          alt=""
          sizes={sizes}
          className="absolute! inset-0"
          imageClassName="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
        >
          <span className="grain absolute! inset-0 bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </RevealImage>

        <CursorLabel>(Quick View)</CursorLabel>
      </button>

      <Reveal className="mt-[19px]" y={14}>
        <p className="flex justify-between gap-4 pr-[54px] text-label font-semibold uppercase">
          <span className="text-stone">{project.category}</span>
          <span className="italic">{project.city}</span>
        </p>
        <h3 className="mt-[5px] flex justify-between gap-4 text-lead">
          {project.name}
          <span className="italic">({project.year})</span>
        </h3>
      </Reveal>
    </article>
  );
}
