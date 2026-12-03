"use client";

import { useState } from "react";
import CropMarks from "@/components/ui/CropMarks";
import CursorLabel from "@/components/ui/CursorLabel";
import FactList from "@/components/ui/FactList";
import GridLines from "@/components/ui/GridLines";
import Reveal from "@/components/ui/Reveal";
import RevealImage from "@/components/ui/RevealImage";
import type { ProjectDetail } from "@/data/projectDetails";
import Lightbox from "./Lightbox";

const CANVAS = 1440;
const percent = (value: number, total: number) => `${(value / total) * 100}%`;

type Props = {
  project: ProjectDetail;
};

export default function ProjectGallery({ project }: Props) {
  const height = project.galleryHeight;
  const [active, setActive] = useState<number | null>(null);
  const images = project.gallery.map((image, i) => ({ src: image.src, alt: `${project.name}, photo ${i + 1}` }));

  return (
    <section aria-label={`${project.name} project facts and photos`} className="mx-auto max-w-[1440px] px-5 pt-[50px] pb-[90px] lg:px-0">
      <div
        style={{ "--ratio": `${CANVAS} / ${height}` } as React.CSSProperties}
        className="relative grid gap-12 lg:block lg:aspect-(--ratio)"
      >
        <GridLines className="inset-y-0 right-[14.58%] left-[15.97%]" />

        <Reveal className="bg-paper lg:absolute lg:top-0 lg:left-[57.64%] lg:w-[40.28%] lg:pb-2.5">
          <FactList facts={project.facts} />
        </Reveal>

        {project.gallery.map((image, i) => {
          // Crop marks sit on the box edge, the photo 10px inside
          const w = image.w - 20;
          const h = image.h - 20;
          const box = {
            "--x": percent(image.x + 10, CANVAS),
            "--y": percent(image.y + 10, height),
            "--w": percent(w, CANVAS),
            "--h": percent(h, height),
            "--aspect": `${w} / ${h}`,
          } as React.CSSProperties;

          return (
            <figure
              key={image.src}
              style={box}
              className="relative aspect-(--aspect) lg:absolute lg:top-(--y) lg:left-(--x) lg:h-(--h) lg:w-(--w) lg:aspect-auto"
            >
              <CropMarks />
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View image ${i + 1}`}
                className="group absolute inset-0 block pointer-fine:cursor-none"
              >
                <RevealImage
                  src={image.src}
                  alt={images[i].alt}
                  sizes={`(min-width: 1024px) ${Math.round((w / CANVAS) * 100)}vw, 100vw`}
                  className="h-full"
                  imageClassName="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
                />
                <CursorLabel>(View image)</CursorLabel>
              </button>
            </figure>
          );
        })}
      </div>

      <Lightbox title={project.name} images={images} index={active} onIndex={setActive} onClose={() => setActive(null)} />
    </section>
  );
}
