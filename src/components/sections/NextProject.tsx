"use client";

import Link from "next/link";
import CropMarks from "@/components/ui/CropMarks";
import CursorLabel from "@/components/ui/CursorLabel";
import Eyebrow from "@/components/ui/Eyebrow";
import RevealImage from "@/components/ui/RevealImage";
import type { ProjectDetail } from "@/data/projectDetails";

const rule = "absolute -inset-x-5 h-px bg-linear-to-r from-transparent via-ink/10 to-transparent lg:-inset-x-[30px]";

type Props = {
  project: ProjectDetail;
  number: string;
  total: string;
};

export default function NextProject({ project, number, total }: Props) {
  return (
    <section aria-labelledby="next-title" className="mx-auto max-w-[1440px] overflow-hidden px-5 py-[95px] lg:px-[30px]">
      <Link
        href={`/projects/${project.slug}`}
        className="group relative grid gap-y-8 py-2.5 lg:grid-cols-[385fr_590fr_365fr] lg:gap-x-5"
      >
        <span className={`${rule} top-[5px]`} />
        <span className={`${rule} bottom-[5px]`} />

        <div className="flex flex-col pt-5 lg:pb-[15px]">
          <Eyebrow>Next project</Eyebrow>
          <h2 id="next-title" className="mt-[22px] max-w-[290px] text-heading text-ink/80 transition-transform duration-700 ease-out-expo group-hover:translate-x-1.5">
            {project.name}
          </h2>
          <p className="mt-auto pt-6 text-right text-label font-semibold uppercase italic max-lg:hidden">
            ({project.year})
          </p>
        </div>

        <figure
          className="relative aspect-[590/400] pointer-fine:cursor-none"
        >
          <CropMarks />
          <RevealImage
            src={project.hero}
            alt=""
            sizes="(min-width: 1024px) 590px, 100vw"
            className="absolute! inset-0"
            imageClassName="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
          >
            <span className="absolute inset-0 bg-black/20" />
          </RevealImage>
          <CursorLabel>(View project)</CursorLabel>
        </figure>

        <div className="flex justify-between gap-6 lg:flex-col lg:pt-[15px]">
          <p className="text-label font-semibold uppercase">
            {project.district}/{project.city}
          </p>
          <p className="text-right text-ink/80 italic">
            <span className="text-[80px] leading-none tracking-[-0.05em]">{number}</span>
            <span className="text-lead not-italic"> / {total}</span>
          </p>
        </div>
      </Link>
    </section>
  );
}
