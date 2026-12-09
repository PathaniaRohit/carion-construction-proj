"use client";

import { useRef } from "react";
import HeroImage from "@/components/ui/HeroImage";
import { motion, useScroll, useTransform } from "framer-motion";

type Props = {
  src: string;
  mobileSrc?: string;
  alt?: string;
  className?: string;
  strength?: number;
  priority?: boolean;
};

export default function ParallaxImage({ src, mobileSrc, alt = "", className = "", strength = 12, priority }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute -inset-y-[15%] inset-x-0">
        <HeroImage src={src} mobileSrc={mobileSrc} alt={alt} priority={priority} />
      </motion.div>
    </div>
  );
}
