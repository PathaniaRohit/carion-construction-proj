"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Brand";
import Button from "@/components/ui/Button";
import { ease } from "@/components/ui/Reveal";
import { nav } from "@/data/site";

export default function Header() {
  const { scrollY } = useScroll();
  const lenis = useLenis();
  const [solid, setSolid] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [overDark, setOverDark] = useState(false);
  const light = solid && !open;
  // Over [data-header-dark] sections the logo stays white (Dec 18 review)
  const dark = light && overDark;
  // Pages without a dark hero start with ink text
  const ink = (light && !overDark) || (pathname === "/projects" && !open);

  useMotionValueEvent(scrollY, "change", (y) => {
    setSolid(y > 120);
    // Header's vertical middle (~50px) inside a dark section?
    setOverDark(
      [...document.querySelectorAll("[data-header-dark]")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 50 && r.bottom >= 50;
      }),
    );
    // Slide away once the footer fills the lower half
    const footer = document.querySelector("footer");
    setAtFooter(!!footer && footer.getBoundingClientRect().top < innerHeight / 2);
  });

  useEffect(() => {
    if (!open) return void lenis?.start();
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  return (
    <header
      // Links close menu, resume scroll
      onClick={(e) => {
        if (!(e.target as Element).closest("a")) return;
        lenis?.start();
        setOpen(false);
      }}
      className={`fixed inset-x-0 top-0 z-40 px-5 pt-2.5 text-paper/80 transition-transform duration-700 ease-out-expo lg:px-[30px] ${
        atFooter && !open ? "-translate-y-full" : ""
      }`}
    >
      <nav
        aria-label="Primary"
        // No bar on scroll: logo and buttons float, per Dec 7 review
        className={`relative mx-auto flex h-20 max-w-[1380px] items-center justify-between transition-colors duration-500 ease-out-expo ${
          ink ? "text-ink" : dark ? "text-paper" : ""
        }`}
      >
        <Link
          href="/"
          aria-label="Carion Construction — home"
          className="transition-opacity hover:opacity-70"
        >
          <Logo className="h-[30px] w-[106px]" />
        </Link>

        <ul
          className={`absolute left-1/2 hidden -translate-x-1/2 gap-10 text-body uppercase transition-[opacity,visibility] duration-500 lg:flex ${
            light || open ? "invisible opacity-0" : ""
          }`}
        >
          {nav.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className={`relative block py-1 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-out-expo hover:after:origin-left hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 ${
                  ink ? "" : "hover:text-paper"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Button
          href="/contact#contact-form"
          tone={ink || dark ? "outlineInk" : "outline"}
          // Overlay has its own CTA
          className={`ml-auto max-lg:hidden ${open ? "invisible" : ""}`}
        >
          Start a Project
        </Button>

        {/* Desktop: Menu slides in by animating its column width instead of popping via display */}
        <div
          className={`grid transition-[grid-template-columns,margin,visibility] duration-500 ease-out-expo ${
            solid ? "grid-cols-[1fr] lg:ml-1.5" : "grid-cols-[1fr] lg:invisible lg:grid-cols-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`flex h-10 items-center gap-2 border text-body whitespace-nowrap uppercase transition-colors duration-500 ${
                dark ? "border-ink bg-paper text-ink" : light ? "border-ink bg-ink text-paper" : ink ? "border-ink" : "border-paper text-paper"
              } ${open ? "px-5" : "px-4"}`}
            >
              <span
                className={`size-2 rounded-full bg-current transition-[width,margin,scale] duration-500 ease-out-expo ${
                  light || open ? "-mr-2 w-0 scale-0" : ""
                }`}
              />
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 -z-10 bg-ink"
          >
            {/* Scroll area starts below the header so items never slide under the logo */}
            <div
              data-lenis-prevent
              className="absolute inset-x-0 top-[100px] bottom-0 overflow-y-auto overscroll-contain px-5 lg:px-[30px]"
            >
              <div className="mx-auto flex min-h-full max-w-[1380px] flex-col pt-[30px] pb-10">
                <ul className="my-auto space-y-2">
                  {nav.map((item, i) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.15 + i * 0.06,
                        ease,
                      }}
                    >
                      <Link
                        href={item.href}
                        aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                        className="group inline-flex items-center gap-5 text-display text-paper/40 italic transition-colors duration-500 hover:text-paper aria-[current=page]:text-paper"
                      >
                        {item.label}
                        <span className="size-3 scale-0 rounded-full bg-paper transition-transform duration-500 ease-out-expo group-aria-[current=page]:scale-100" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <Button
                  href="/contact#contact-form"
                  tone="light"
                  className="mt-10 self-start"
                >
                  Start a Project
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
