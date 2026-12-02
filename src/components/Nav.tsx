"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { site } from "@/content";
import { Flower } from "./Ornaments";
import Button from "./Button";

const ease = [0.16, 1, 0.3, 1] as const;
// "/#x" = a section on the home page; "/x" = its own page
export const nav = [
  ["Work", "/#work"],
  ["Expertise", "/#expertise"],
  ["Services", "/#services"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2 ${className}`}>
      <Flower className="size-7 text-pink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[72deg]" />
      <span className="font-cond text-2xl uppercase tracking-wide">{site.name}</span>
    </Link>
  );
}

/**
 * Fixed header. Transparent over the hero; once you scroll past it, it becomes a solid bar
 * that hides while scrolling down and returns on scroll up. Phones get a full-screen menu.
 */
export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  const [section, setSection] = useState("");
  const path = usePathname();
  const active = path === "/" ? section : path.startsWith("/blog") ? "/blog" : path;

  // close the menu whenever the page changes
  useEffect(() => setOpen(false), [path]);

  // on the home page, glide to the section instead of jumping
  const go = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("/#") || path !== "/") return; // other pages: normal navigation
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      if (lenis) lenis.scrollTo(href.slice(1), { offset: -70 });
      else document.querySelector(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  // deliberate hide/show: only after a sustained scroll in one direction, never on jitter
  useEffect(() => {
    let last = window.scrollY;
    let travel = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - last;
      last = y;
      // home: solid once past the hero; other pages have no hero, so turn solid almost straight away
      setSolid(y > (path === "/" ? window.innerHeight * 0.85 : 60));
      if (y < window.innerHeight * 0.6) {
        setHidden(false);
        travel = 0;
        return;
      }
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      if (travel > 90) setHidden(true);
      if (travel < -24) setHidden(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  // which home-page section is on screen
  useEffect(() => {
    const ids = nav.filter(([, h]) => h.startsWith("/#")).map(([, h]) => h.slice(2));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection("/#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  return (
    <>
      <motion.header
        initial={{ y: "-100%", opacity: 0 }}
        animate={{ y: hidden && !open ? "-110%" : "0%", opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,backdrop-filter,border-color] duration-500 ${
          solid && !open ? "border-b border-white/10 bg-char/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className={`flex items-center justify-between px-5 transition-[padding] duration-500 md:px-10 ${solid ? "py-3.5" : "py-5 md:py-7"}`}>
          <Logo />
          <nav className="hidden gap-10 text-[15px] uppercase lg:flex">
            {nav.map(([l, href]) => (
              <Link key={href} href={href} onClick={(e) => go(e, href)} className={`group relative transition-colors duration-300 hover:text-pink ${active === href ? "text-pink" : ""}`}>
                {l}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-pink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${active === href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button href="/contact" size="sm" className="max-md:hidden">
              Work with me
            </Button>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-11 items-center gap-2.5 pl-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors hover:text-pink lg:hidden"
            >
              <span className="relative block h-4 w-[3.4rem] overflow-hidden text-right">
                <motion.span className="absolute right-0 block" animate={{ y: open ? "-100%" : "0%" }} transition={{ duration: 0.4, ease }}>
                  Menu
                </motion.span>
                <motion.span className="absolute right-0 block" initial={{ y: "100%" }} animate={{ y: open ? "0%" : "100%" }} transition={{ duration: 0.4, ease }}>
                  Close
                </motion.span>
              </span>
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <motion.path animate={{ d: open ? "M3 1l12 10" : "M1 3h16" }} transition={{ duration: 0.3 }} />
                <motion.path animate={{ d: open ? "M3 11L15 1" : "M7 9h10" }} transition={{ duration: 0.3 }} />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 40px)" }}
            animate={{ clipPath: "circle(150% at 92% 40px)" }}
            exit={{ clipPath: "circle(0% at 92% 40px)" }}
            transition={{ duration: 0.6, ease }}
            data-menu className="fixed inset-0 z-40 flex flex-col justify-between bg-char px-5 pb-10 pt-28 text-white md:px-10 lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {nav.map(([l, href], i) => (
                <motion.div key={href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease }}>
                  <Link
                    href={href}
                    onClick={(e) => go(e, href)}
                    className={`font-cond flex items-center justify-between border-b border-white/10 py-3 text-6xl uppercase ${active === href ? "text-pink" : ""}`}
                  >
                    {l}
                    <Flower className="size-6 text-pink" />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="flex flex-col items-start gap-6 text-white/60">
              <Button href="/contact">Work with me</Button>
              <div>
              <p>{site.role}</p>
              <a href={`mailto:${site.email}`} className="mt-1 block text-white">
                {site.email}
              </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
