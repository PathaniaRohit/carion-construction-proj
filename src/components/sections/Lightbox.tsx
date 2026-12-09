"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import CursorLabel from "@/components/ui/CursorLabel";
import { ease } from "@/components/ui/Reveal";

type Props = {
  title: string;
  images: { src: string; alt: string }[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0");
const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 80, scale: 0.98 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -80, scale: 0.98 }),
};

export default function Lightbox({ title, images, index, onIndex, onClose }: Props) {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dir, setDir] = useState(1);
  const open = index !== null;

  const show = (i: number) => {
    if (index === null || i === index) return;
    setDir(i > index ? 1 : -1);
    onIndex(i);
  };
  const go = (step: number) => {
    if (index === null) return;
    setDir(step);
    onIndex((index + step + images.length) % images.length);
  };

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    closeRef.current?.focus();
    return () => {
      lenis?.start();
    };
  }, [open, lenis]);

  // Keep the active thumbnail in view when the strip overflows (mobile)
  useEffect(() => {
    document.querySelector("[data-thumbs] [aria-current]")?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [index]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease }}
          className="fixed inset-0 z-50 bg-ink text-paper"
        >
          {/* Top bar mirrors the site header */}
          <div className="absolute inset-x-0 top-0 z-20 mx-auto flex h-[90px] max-w-[1440px] items-center justify-between gap-5 px-5 pt-2.5 lg:px-[30px]">
            {/* Long names truncate so the counter and Close keep their size */}
            <p className="min-w-0 truncate text-body text-paper/60 uppercase max-md:flex-1">{title}</p>
            <p aria-live="polite" className="shrink-0 font-mono text-body whitespace-nowrap tabular-nums">
              {pad(index + 1)}
              <span className="text-paper/40"> / {pad(images.length)}</span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="flex h-10 shrink-0 items-center border border-paper px-5 text-body text-paper uppercase transition-colors duration-500 hover:bg-paper hover:text-ink"
            >
              Close
            </button>
          </div>

          {/* Stage */}
          <div className="absolute inset-x-5 top-[100px] bottom-[110px] overflow-hidden md:inset-x-[100px] md:bottom-[120px]">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={index}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.8, ease }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, { offset }) => Math.abs(offset.x) > 80 && go(offset.x < 0 ? 1 : -1)}
                className="absolute inset-0 md:pointer-events-none"
              >
                <Image src={images[index].src} alt={images[index].alt} fill sizes="100vw" draggable={false} className="object-contain" />
              </motion.div>
            </AnimatePresence>

            {/* Desktop: click either half to move, with the site's cursor circle */}
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute inset-y-0 left-0 hidden w-1/2 cursor-none md:block">
              <CursorLabel>(Prev)</CursorLabel>
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute inset-y-0 right-0 hidden w-1/2 cursor-none md:block">
              <CursorLabel>(Next)</CursorLabel>
            </button>
          </div>

          {/* Thumbnails */}
          <div data-thumbs className="absolute inset-x-0 bottom-[30px] flex justify-center-safe gap-2.5 overflow-x-auto px-5 [scrollbar-width:none]">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                onClick={() => show(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index || undefined}
                className="relative h-[50px] w-[70px] shrink-0 overflow-hidden opacity-40 transition-opacity duration-500 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-paper after:transition-transform after:duration-700 after:ease-out-expo hover:opacity-80 aria-[current=true]:opacity-100 aria-[current=true]:after:scale-x-100"
              >
                <Image src={image.src} alt="" fill sizes="70px" className="object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
