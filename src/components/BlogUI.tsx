"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

/** Thin pink bar across the very top that fills as you read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-pink" />;
}

/** "On this page" list; highlights the section currently being read. */
export function Toc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  if (!items.length) return null;
  return (
    <nav aria-label="On this page">
      <p className="text-sm text-ink/50">On this page</p>
      <ol className="mt-4 space-y-2.5 text-sm leading-snug">
        {items.map((t) => (
          <li key={t.id}>
            <a href={`#${t.id}`} className={`block border-l-2 pl-3 transition-colors duration-300 ${active === t.id ? "border-pink text-ink" : "border-transparent text-ink/45 hover:text-ink"}`}>
              {t.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Share links; the page URL is read in the browser so it's always the live one. */
export function Share({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => setUrl(window.location.href), []);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["WhatsApp", `https://wa.me/?text=${t}%20${u}`],
    ["X", `https://x.com/intent/post?text=${t}&url=${u}`],
    ["Email", `mailto:?subject=${t}&body=${u}`],
  ];
  return (
    <div>
      <p className="text-sm text-ink/50">Share</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {links.map(([l, h]) => (
          <a key={l} href={h} target="_blank" rel="noreferrer" className="text-ink/70 underline decoration-ink/15 underline-offset-4 transition-colors hover:text-ink hover:decoration-pink">
            {l}
          </a>
        ))}
        <button
          onClick={() => {
            navigator.clipboard?.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }}
          className="text-ink/70 underline decoration-ink/15 underline-offset-4 transition-colors hover:text-ink hover:decoration-pink"
        >
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
