"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const spring = { stiffness: 300, damping: 30, mass: 0.6 };
const HALF = 75; // half the 150px circle

// Circle label that follows the cursor while it is over the parent element (desktop only)
export default function CursorLabel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cursorX = useSpring(x, spring);
  const cursorY = useSpring(y, spring);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const track = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      x.set(e.clientX - rect.left - HALF);
      y.set(e.clientY - rect.top - HALF);
    };
    const enter = (e: PointerEvent) => {
      track(e);
      cursorX.jump(x.get());
      cursorY.jump(y.get());
      setOn(true);
    };
    const leave = () => setOn(false);
    parent.addEventListener("pointerenter", enter);
    parent.addEventListener("pointermove", track);
    parent.addEventListener("pointerleave", leave);
    return () => {
      parent.removeEventListener("pointerenter", enter);
      parent.removeEventListener("pointermove", track);
      parent.removeEventListener("pointerleave", leave);
    };
  }, [x, y, cursorX, cursorY]);

  return (
    <motion.span
      ref={ref}
      aria-hidden
      data-on={on || undefined}
      style={{ x: cursorX, y: cursorY }}
      className="pointer-events-none absolute top-0 left-0 z-10 hidden size-[150px] scale-0 items-center justify-center rounded-full bg-paper text-label font-semibold text-ink uppercase opacity-0 transition-[scale,opacity] duration-500 ease-out-expo data-on:scale-100 data-on:opacity-100 pointer-fine:flex"
    >
      {children}
    </motion.span>
  );
}
