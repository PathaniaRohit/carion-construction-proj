"use client";

import { useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";

// New pages open at top
function ScrollReset() {
  const lenis = useLenis();
  const pathname = usePathname();
  const last = useRef(pathname);
  const traversing = useRef(false);

  useEffect(() => {
    const onPop = () => (traversing.current = true);
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    // Back/forward and anchors keep position
    if (!traversing.current && !location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
    traversing.current = false;
  }, [pathname, lenis]);

  return null;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.09, anchors: { offset: -40 } }}>
      <ScrollReset />
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ReactLenis>
  );
}
