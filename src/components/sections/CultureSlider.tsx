"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import CropMarks from "@/components/ui/CropMarks";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal, { ease } from "@/components/ui/Reveal";
import ScrollRevealText from "@/components/ui/ScrollRevealText";

const slides = [
  {
    src: "/images/careers/Careers2.jpg",
    alt: "Four Carion crew members in hard hats on a rebar deck",
  },
  {
    src: "/images/careers/Careers3.jpg",
    alt: "Four Carion crew members in hard hats on a rebar deck",
  },
  {
    src: "/images/careers/Careers2.jpg",
    alt: "Four Carion crew members in hard hats on a rebar deck",
  },
  {
    src: "/images/careers/Careers3.jpg",
    alt: "Four Carion crew members in hard hats on a rebar deck",
  },
  {
    src: "/images/careers/Careers2.jpg",
    alt: "Four Carion crew members in hard hats on a rebar deck",
  },
  {
    src: "/images/careers/Careers3.jpg",
    alt: "Four Carion crew members in hard hats on a rebar deck",
  },
];

// Sides sit 30px off centre
const sideScale = 850 / 970;
const sideShift = 940 / 970;

const rule = "absolute inset-x-0 h-px bg-ink/10";
const arrow =
  "flex size-[50px] items-center justify-center transition-colors duration-500";

// Two off-screen slots each side
const offsets = [-2, -1, 0, 1, 2];

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
      className={`size-[18px] ${className}`}
    >
      <path d="M6.5 3.5 12 9l-5.5 5.5" />
    </svg>
  );
}

export default function CultureSlider() {
  // Unbounded index keeps keys stable
  const [active, setActive] = useState(1);
  const go = (step: number) => setActive((current) => current + step);

  return (
    <section
      aria-labelledby="culture-title"
      className="overflow-x-clip pt-[100px]"
    >
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 lg:grid-cols-[200fr_700fr_480fr] lg:items-center lg:gap-0 lg:px-[30px]">
        <Eyebrow className="lg:self-start lg:pt-[9px]">Our Culture</Eyebrow>
        <ScrollRevealText
          id="culture-title"
          className="max-w-[700px] text-title text-ink/80"
        >
          Safety is our highest priority. Our crews work on concrete formwork
          projects across the Lower Mainland. On site, that means planning the
          work before it starts, keeping each other informed as conditions
          change, and speaking up when something doesn’t look right.
        </ScrollRevealText>
        <div className="flex gap-2.5 lg:mr-5 lg:justify-self-end">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className={`${arrow} bg-ink/10 text-ink hover:bg-ink hover:text-paper`}
          >
            <Chevron className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className={`${arrow} bg-ink text-paper hover:bg-ink/80`}
          >
            <Chevron />
          </button>
        </div>
      </div>

      <Reveal y={40} className="relative mt-[64px] py-[5px]">
        <span className={`${rule} top-0`} />
        <span className={`${rule} bottom-0`} />
        <div className="relative mx-auto aspect-[970/542] w-[min(67.36%,970px)]">
          {offsets.map((offset) => {
            const index = active + offset;
            const slide =
              slides[((index % slides.length) + slides.length) % slides.length];
            return (
              <motion.figure
                key={index}
                aria-hidden={offset !== 0}
                initial={false}
                animate={{
                  x: `${offset * sideShift * 100}%`,
                  scale: offset ? sideScale : 1,
                }}
                transition={{ duration: 0.9, ease }}
                className="absolute inset-0 overflow-hidden"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 1440px) 970px, 68vw"
                  className="object-cover"
                />
              </motion.figure>
            );
          })}
          <CropMarks />
        </div>
      </Reveal>
    </section>
  );
}
