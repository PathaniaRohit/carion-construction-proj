"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import CropMarks from "@/components/ui/CropMarks";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import type { ProjectDetail } from "@/data/projectDetails";

type Featured = ProjectDetail & { category: string };

// Shrinking frames, lead card gets a caption
const aspects = ["aspect-[590/410]", "aspect-[390/265]", "aspect-[370/180]"];

// Grid lines from Approach, ending on each frame; x tracks the 1440 grid
const lines = [
  ["left-[calc(100.1%+4.4px)] -bottom-[5px]"],
  ["left-[calc(48.24%+6.9px)] bottom-full", "left-[calc(96.32%+19.4px)] -bottom-[5px]"],
  ["left-[calc(46.8%+21.9px)] bottom-full"],
];

const caption = (p: Featured) => (
  <>
    <p className="flex justify-between gap-4 pr-[54px] text-label font-semibold uppercase">
      <span className="text-stone">{p.category}</span>
      <span className="italic">{p.city}</span>
    </p>
    <p className="mt-[5px] flex justify-between gap-4 text-lead">
      <Link href={`/projects/${p.slug}`} className="hover:opacity-70">
        {p.name}
      </Link>
      <span className="italic">({p.year})</span>
    </p>
  </>
);

// In-out curve reads as one deliberate sweep
const wipe = { duration: 1.2, ease: [0.76, 0, 0.24, 1] as const };

export default function FeaturedProjects({ projects }: { projects: Featured[] }) {
  const [start, setStart] = useState(0);
  const shown = [0, 1, 2].map((k) => projects[(start + k) % projects.length]);
  const lead = shown[0];

  return (
    <section
      aria-labelledby="featured-title"
      className="relative mx-auto max-w-[1440px] overflow-y-clip px-5 pt-[100px] pb-[100px] lg:px-[30px] lg:pt-[50px]"
    >
      <Eyebrow>Featured projects</Eyebrow>
      <Reveal as="h2" id="featured-title" className="mt-[22px] text-heading text-ink/80">
        Work we’re proud of.
      </Reveal>

      <ul className="mt-14 grid items-start gap-x-2.5 gap-y-14 md:grid-cols-[590fr_390fr_370fr] lg:mt-[50px] lg:px-[5px]">
        {shown.map((project, i) => {
          const frame = (
            <span className={`relative block ${aspects[i]}`}>
              {lines[i].map((line) => (
                <span key={line} aria-hidden className={`absolute -top-[100vh] hidden w-px bg-ink/10 lg:block ${line}`} />
              ))}
              <CropMarks />
              {/* New photo wipes over the old one, frames staggered left to right */}
              <AnimatePresence initial={false}>
                <motion.span
                  key={project.slug}
                  initial={{ clipPath: "inset(0 0 0 100%)", zIndex: 1 }}
                  animate={{ clipPath: "inset(0 0 0 0%)", zIndex: 1 }}
                  exit={{ zIndex: 0 }}
                  transition={{ ...wipe, delay: i * 0.08 }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <motion.span
                    initial={{ scale: 1.15, x: "12%" }}
                    animate={{ scale: 1, x: 0 }}
                    exit={{ x: "-12%" }}
                    transition={{ ...wipe, delay: i * 0.08 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={project.hero}
                      alt={project.name}
                      fill
                      sizes="(min-width: 768px) 41vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
                    />
                  </motion.span>
                </motion.span>
              </AnimatePresence>
            </span>
          );

          return (
            <Reveal as="li" key={i} delay={i * 0.08} className={i === 0 ? "relative z-10" : undefined}>
              {/* Mobile is a plain list of links; from md, side cards preview in the lead frame */}
              <Link
                href={`/projects/${project.slug}`}
                onClick={(e) => {
                  if (i === 0 || !matchMedia("(min-width: 768px)").matches) return;
                  e.preventDefault();
                  setStart(start + i);
                }}
                className="group block"
              >
                {frame}
              </Link>
              {i > 0 && <div className="mt-[19px] md:hidden">{caption(project)}</div>}

              {i === 0 && (
                // Vertical-only mask: captions never overlap, italic overhang stays visible
                <div aria-live="polite" className="mt-[19px] grid [clip-path:inset(0_-1rem)]">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={lead.slug}
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-105%" }}
                      transition={{ ...wipe, delay: 0.1 }}
                      className="col-start-1 row-start-1"
                    >
                      {caption(lead)}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
