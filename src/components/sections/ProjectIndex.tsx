"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import CropMarks from "@/components/ui/CropMarks";
import Eyebrow from "@/components/ui/Eyebrow";
import GridLines from "@/components/ui/GridLines";
import { ease } from "@/components/ui/Reveal";
import type { ProjectDetail } from "@/data/projectDetails";

const count = (n: number) => String(n).padStart(2, "0");

// Keyframes kept stable so motion only replays them when an image becomes the top layer.
const reveal = { clipPath: ["inset(100% 0 0 0)", "inset(0% 0 0 0)"] };

const swap = {
  initial: { y: "35%", opacity: 0 },
  animate: { y: "0%", opacity: 1, transition: { duration: 0.9, delay: 0.1, ease } },
  // Quick exit so the outgoing number is gone before the next one is solid (no double-exposure).
  exit: { y: "-35%", opacity: 0, transition: { duration: 0.35, ease } },
};

type Props = {
  projects: ProjectDetail[];
};

export default function ProjectIndex({ projects }: Props) {
  const [active, setActive] = useState(0);
  // Paint order of the stacked images; last = top.
  const [stack, setStack] = useState(() => projects.map((_, i) => i).reverse());
  const raise = (i: number) =>
    setStack((s) => (s.at(-1) === i ? s : [...s.filter((x) => x !== i), i]));
  // Images only wipe in once decoded; a hover that beats the download waits for it.
  const ready = useRef(new Set<number>());
  const wanted = useRef(0);
  const activate = (i: number) => {
    setActive(i);
    wanted.current = i;
    if (ready.current.has(i)) raise(i);
  };
  const onReady = (i: number) => {
    ready.current.add(i);
    if (wanted.current === i) raise(i);
  };
  const project = projects[active];

  const facts = [
    ["Location", `${project.city}, BC`],
    ["Project type", project.type],
    ["Year", `(${project.year})`],
  ];

  return (
    <section
      aria-labelledby="projects-title"
      className="relative mx-auto max-w-[1440px] px-5 pt-[150px] pb-[100px] lg:px-[30px] lg:pt-[160px]"
    >
      <GridLines
        count={4}
        className="top-[120px] right-[28.47%] bottom-[60px] left-[29.86%]"
      />

      <div className="relative grid gap-10 lg:grid-cols-[405fr_590fr_305fr]">
        <nav aria-label="Project list">
          <h1 id="projects-title" className="sr-only">
            Carion projects
          </h1>
          <Eyebrow>Projects</Eyebrow>
          <ol className="mt-[54px] lg:mask-[linear-gradient(#000_55%,rgb(0_0_0/0.45))]">
            {projects.map((item, i) => (
              <li key={item.slug}>
                <Link
                  href={`/projects/${item.slug}`}
                  onPointerEnter={() => activate(i)}
                  onFocus={() => activate(i)}
                  aria-current={i === active ? "true" : undefined}
                  className={`flex items-center py-2 text-title transition-colors duration-500 lg:py-[5px] ${
                    i === active
                      ? "text-ink/80"
                      : "text-stone hover:text-ink/60"
                  }`}
                >
                  <span
                    className={`size-2 shrink-0 rounded-full max-lg:hidden bg-current transition-[width,margin] duration-500 ease-out-expo ${
                      i === active ? "mr-2.5" : "w-0"
                    }`}
                  />
                  <span className="relative mr-4 aspect-[590/400] w-[84px] shrink-0 overflow-hidden lg:hidden">
                    <Image
                      src={item.hero}
                      alt=""
                      fill
                      sizes="84px"
                      className="object-cover"
                    />
                  </span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <Link
          href={`/projects/${project.slug}`}
          tabIndex={-1}
          aria-hidden
          className="relative mt-[72px] hidden aspect-[590/400] self-start lg:block"
        >
          <CropMarks />
          <span className="absolute inset-0 isolate overflow-hidden">
            {/* All images stay mounted and decoded; hovering only re-stacks and wipes the new one in on top. */}
            {projects.map((item, i) => (
              <motion.span
                key={item.slug}
                initial={false}
                animate={i === stack.at(-1) ? reveal : undefined}
                transition={{ duration: 0.9, ease }}
                style={{ zIndex: stack.indexOf(i) }}
                className="absolute inset-0"
              >
                <Image
                  src={item.hero}
                  alt=""
                  fill
                  sizes="590px"
                  loading="eager"
                  // Decode up front; hidden layers otherwise decode on first reveal and hitch.
                  onLoad={(e) =>
                    e.currentTarget
                      .decode()
                      .catch(() => {})
                      .then(() => onReady(i))
                  }
                  className="object-cover"
                />
              </motion.span>
            ))}
          </span>

          <span className="absolute -right-[70px] -bottom-[62px] flex items-end text-paper italic mix-blend-difference">
            <span className="relative h-[200px] w-[230px] text-right text-[200px] leading-none tracking-[-0.05em]">
              <AnimatePresence initial={false}>
                <motion.span
                  key={project.slug}
                  {...swap}
                  className="absolute inset-0"
                >
                  {count(active + 1)}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="mb-2 ml-1 text-lead not-italic">
              / {count(projects.length)}
            </span>
          </span>
        </Link>

        <dl className="hidden space-y-[18px] self-start text-label font-semibold uppercase lg:mt-[198px] lg:block lg:pl-[43%]">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-stone">{label}</dt>
              <dd className="mt-0.5">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
