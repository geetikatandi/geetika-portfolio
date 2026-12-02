"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "motion/react";
import { site, type Piece } from "@/content";
import { Flower, RingText } from "./Ornaments";
import Button from "./Button";
import { toolLogos } from "./toolLogos";
import { Logo, nav } from "./Nav";
import ParticleText from "./ParticleText";

const ease = [0.16, 1, 0.3, 1] as const;
const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, ease },
};
const wrap = "mx-auto max-w-[84rem] px-5 md:px-10";

/* ---------- About ---------- */
export function About() {
  const b = site.bio;
  return (
    <section id="about" className="bg-white pb-20 pt-24 text-ink md:pb-24 md:pt-32">
      <div className={`${wrap} grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16`}>
        <motion.h2 {...reveal} className="text-3xl font-bold uppercase tracking-tight md:pl-[18%] md:text-[2.6rem]">
          About me
        </motion.h2>
        <motion.p {...reveal} className="max-w-3xl text-lg leading-snug text-ink/55 md:text-[1.35rem]">
          {b.lead} <span className="text-ink">{b.highlight}</span>
          {b.rest} <span className="text-ink">{b.highlight2}</span>
          {b.end}
        </motion.p>
        <motion.div {...reveal} className="md:col-start-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink">Who I work with</p>
          <p className="font-cond mt-3 max-w-3xl text-2xl uppercase leading-[1.15] text-ink/30 md:text-3xl">
            {site.industries.map((x, i) => (
              <span key={x}>
                <span className="whitespace-nowrap text-ink transition-colors duration-300 hover:text-pink">{x}</span>
                {i < site.industries.length - 1 && <span aria-hidden> / </span>}
              </span>
            ))}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Statement: big staggered lines, cards tucked around them ---------- */
export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const up = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const down = useTransform(scrollYProgress, [0, 1], [-20, 30]);
  const w = site.statementImages;
  // reference layout: two cards high on the right beside line 2, two low on the left under line 3
  const cards = [
    { src: w[0], cls: "right-[15.5%] top-[30%]", y: down },
    { src: w[1], cls: "right-0 top-[30%]", y: up },
    { src: w[2], cls: "left-0 top-[74%]", y: up },
    { src: w[3], cls: "left-[15.5%] top-[78%]", y: down },
  ];
  const [l1, l2, l3] = site.statement;
  const line = (t: string, i: number) => (
    <span className="block overflow-hidden">
      <motion.span className="block" initial={{ y: "100%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.12, ease }}>
        {t}
      </motion.span>
    </span>
  );
  return (
    <section ref={ref} className="overflow-hidden bg-white pb-24 pt-20 text-ink md:pt-28 xl:pb-[19vw]">
      <div className={`${wrap} relative`}>
        <h2 className="font-cond relative z-10 text-[15vw] uppercase leading-[0.92] md:text-[8.4vw]">
          <span className="block xl:pl-[22%]">{line(l1, 0)}</span>
          <span className="block xl:w-[58%] xl:text-right">
            {line(l2, 1)}
            {line(l3, 2)}
          </span>
        </h2>
        {cards.map((c, i) => (
          <motion.div
            key={i}
            aria-hidden
            style={{ y: c.y }}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 + i * 0.08, ease }}
            className={`absolute hidden aspect-[3/4] w-[14%] overflow-hidden rounded-2xl transition-[scale,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:-rotate-2 hover:scale-105 xl:block ${c.cls}`}
          >
            <Image src={c.src} alt="" fill sizes="14vw" className="object-cover" />
          </motion.div>
        ))}
        {/* phones/tablets: prints scattered on a table */}
        <div aria-hidden className="relative mt-8 h-[92vw] md:h-[50vw] xl:hidden">
          {[
            { c: cards[2], cls: "left-0 top-[4%] w-[44%] -rotate-6", z: "z-0" },
            { c: cards[1], cls: "right-0 top-0 w-[46%] rotate-[5deg]", z: "z-10" },
            { c: cards[3], cls: "left-[30%] top-[38%] w-[40%] -rotate-2", z: "z-20" },
          ].map(({ c, cls, z }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.1, ease }}
              className={`absolute aspect-[3/4] overflow-hidden rounded-2xl border-[5px] border-white shadow-[0_20px_40px_-12px_rgba(0,0,0,0.35)] ${cls} ${z}`}
            >
              <Image src={c.src} alt="" fill sizes="46vw" className="object-cover" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Skills & expertise: one big block of type; light a word to read what it means ---------- */
export function Skills() {
  const list = site.expertise;
  const [k, setK] = useState(0);
  const [held, setHeld] = useState(false); // stop cycling once someone interacts
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.5 });
  useEffect(() => {
    if (held || !seen) return;
    const t = setInterval(() => setK((v) => (v + 1) % list.length), 3800);
    return () => clearInterval(t);
  }, [held, seen, list.length]);
  const x = list[k];

  return (
    <section id="expertise" className="overflow-hidden bg-char py-20 text-white md:py-28">
      <div className={wrap}>
        <div className="flex items-baseline justify-between gap-6">
          <motion.p {...reveal} className="text-xs font-semibold uppercase tracking-[0.2em] text-pink">
            Skills &amp; expertise
          </motion.p>
          <motion.p {...reveal} className="hidden max-w-xs text-right font-serif text-xl italic leading-snug text-white/60 md:block">
            One person for the whole digital side of your business.
          </motion.p>
        </div>

        <div ref={box} onPointerEnter={() => setHeld(true)}>
          <h2 className="font-cond mt-8 text-center text-[12.5vw] uppercase leading-[0.9] md:mt-12 md:text-[7.2vw]">
            {list.map((d, i) => (
              <span key={d.name}>
                <button
                  onMouseEnter={() => setK(i)}
                  onFocus={() => setK(i)}
                  onClick={() => {
                    setHeld(true);
                    setK(i);
                  }}
                  aria-pressed={i === k}
                  className={`uppercase transition-colors duration-500 ${i === k ? "text-white" : "text-white/20 hover:text-white/50"}`}
                >
                  {d.name}
                </button>
                {i < list.length - 1 && (
                  <Flower
                    className={`mx-[0.18em] inline-block size-[0.42em] -translate-y-[0.08em] align-middle text-pink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${i === k ? "rotate-[72deg]" : ""}`}
                  />
                )}
              </span>
            ))}
          </h2>

          <div className="mx-auto mt-10 min-h-[13rem] max-w-2xl text-center md:mt-14 md:min-h-[10rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }}>
                <p className="font-serif text-2xl italic leading-snug text-white/80 md:text-[1.9rem]">{x.line}</p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">{x.tools.join("  ·  ")}</p>
                {"more" in x && x.more && (
                  <a href={x.more} className="group mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-pink">
                    How I help with this
                    <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1">↓</span>
                  </a>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Capabilities: everything she can take on, set like an index page ---------- */
function CapGroup({ g, i }: { g: (typeof site.capabilities)[number]; i: number }) {
  const [open, setOpen] = useState(false); // phones: tap to open; large screens: always open
  return (
    <motion.li {...reveal} transition={{ ...reveal.transition, delay: (i % 5) * 0.05 }} className="group">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-start justify-between gap-4 py-4 text-left xl:pointer-events-none xl:py-0">
        <span>
          <span className="font-cond flex items-center gap-2.5 text-[2rem] uppercase leading-none xl:text-[1.7rem]">
            <Flower className="size-4 shrink-0 text-pink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[72deg]" />
            {g.name}
          </span>
          <span className="mt-2 block font-serif text-lg italic leading-snug text-ink/55">{g.when}</span>
        </span>
        <span aria-hidden className={`mt-1 text-2xl leading-none text-ink/40 transition-transform duration-300 xl:hidden ${open ? "rotate-45" : ""}`}>
          +
        </span>
      </button>
      <ul className={`${open ? "block" : "hidden"} space-y-1.5 pb-4 pl-[1.6rem] text-[15px] leading-snug text-ink/75 xl:mt-5 xl:block xl:pb-0 xl:pl-0`}>
        {g.items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </motion.li>
  );
}

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-white py-24 text-ink md:py-32">
      <div className={wrap}>
        <div className="grid gap-6 md:grid-cols-[1.4fr_0.6fr] md:items-end">
          <motion.h2 {...reveal} className="font-cond text-[14vw] uppercase leading-[0.85] md:text-[7.2vw]">
            What I can take
            <br />
            off your plate
          </motion.h2>
          <motion.p {...reveal} className="max-w-sm font-serif text-2xl italic leading-snug text-ink/60 md:justify-self-end md:pb-2 md:text-right">
            Pick one thing or hand over the lot. Most clients start with one and add more as they grow.
          </motion.p>
        </div>
        <ul className="mt-12 grid md:mt-20 md:grid-cols-2 md:gap-x-12 xl:grid-cols-5 xl:gap-x-10 xl:gap-y-16">
          {site.capabilities.map((g, i) => (
            <CapGroup key={g.name} g={g} i={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Toolkit: two slow rows of tool names ---------- */
export function Toolkit() {
  return (
    <section aria-label="Tools I use" className="overflow-hidden bg-char py-16 text-white md:py-20">
      <div className={`${wrap} flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between`}>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink">Toolkit</p>
        <p className="font-serif text-xl italic text-white/55">The tools I use day to day. Already have your own? I’ll learn them.</p>
      </div>
      <div className="mt-8 space-y-3 md:mt-10">
        {site.tools.map((row, r) => (
          <div key={r} className="flex">
            <motion.div
              className="flex w-max shrink-0"
              animate={{ x: r ? ["-50%", "0%"] : ["0%", "-50%"] }}
              transition={{ duration: 90, ease: "linear", repeat: Infinity }}
            >
              {[...row, ...row].map((t, j) => {
                const logo = toolLogos[t];
                return (
                  <span
                    key={j}
                    aria-hidden={j >= row.length}
                    style={{ "--brand": logo?.hex || "#e3b5b5" } as React.CSSProperties}
                    className="font-cond flex shrink-0 items-center gap-3 px-5 text-4xl uppercase text-white/80 transition-colors duration-300 hover:text-[var(--brand)] md:gap-4 md:px-7 md:text-6xl"
                  >
                    {logo ? (
                      <svg viewBox={logo.vb} aria-hidden className="size-[0.72em] shrink-0 fill-current" dangerouslySetInnerHTML={{ __html: logo.body }} />
                    ) : (
                      <Flower className="size-[0.5em] shrink-0 text-pink" />
                    )}
                    {t}
                  </span>
                );
              })}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Work: tilted 3D carousel ---------- */
function Card({ p, active }: { p: Piece; active: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!v.current) return;
    if (active) v.current.play().catch(() => {});
    else v.current.pause();
  }, [active]);
  return (
    <div className="relative size-full overflow-hidden rounded-3xl bg-ink/5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-ink/10" aria-label={`${p.title}, ${p.client}`} role="img">
      {p.image && <Image src={p.image} alt="" fill sizes="(min-width: 768px) 22vw, 60vw" className="object-cover" />}
      {p.video && <video ref={v} src={p.video} muted loop playsInline preload="none" className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`} />}
    </div>
  );
}

export function Work() {
  const items = site.work;
  const [i, setI] = useState(0);
  const n = items.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const cur = items[i];
  const startX = useRef<number | null>(null);
  // phones: bigger cards, packed a little closer so the neighbours still peek in from the sides
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(max-width: 767px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const step = narrow ? 97 : 112;
  // remember each card's last offset so a card wrapping round the back jumps instead of sweeping across
  const prevD = useRef<number[]>([]);
  useEffect(() => {
    prevD.current = items.map((_, j) => {
      let d = j - i;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return d;
    });
  }, [i, items, n]);
  return (
    <section
      id="work"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }} className="overflow-hidden bg-white py-24 text-ink md:py-32">
      <div className={wrap}>
        <div className="grid gap-6 md:grid-cols-2 md:px-[8%]">
          <motion.p {...reveal} className="text-xl font-bold uppercase leading-tight md:text-[1.7rem]">
            View my
            <br />
            latest work
          </motion.p>
          <motion.p {...reveal} className="max-w-md text-[15px] leading-relaxed text-ink/70">
            Social posts, ads, search, dashboards, automations and AI visuals: a cross-section of recent work.
          </motion.p>
        </div>
        <motion.h2 {...reveal} className="font-cond mt-10 text-right text-[16vw] uppercase leading-[0.85] md:pr-[8%] md:text-[8.4vw]">
          Selected work
        </motion.h2>
      </div>

      {/* concave wall: centre card sits back (smaller, lower), outer cards come forward and turn in */}
      <div
        className="relative mt-10 h-[118vw] touch-pan-y [perspective:1400px] md:h-[52vw] lg:h-[40vw]"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
      >
        {items.map((p, j) => {
          let d = j - i;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const ad = Math.abs(d);
          const jump = prevD.current[j] !== undefined && Math.abs(prevD.current[j] - d) > 2;
          return (
            <motion.button
              key={p.title}
              onClick={() => setI(j)}
              aria-label={p.title}
              className={`absolute left-1/2 top-1/2 aspect-[3/4] h-[76%] origin-center md:h-[78%] outline-offset-4 ${d === 0 ? "cursor-default" : "cursor-pointer [&>div]:transition-[filter] [&>div]:duration-300 hover:[&>div]:brightness-110"}`}
              animate={{
                x: `calc(-50% + ${d * step}%)`,
                // desktop: a curved wall (outer cards come forward and turn in)
                // phones: a flat deck (current card in front, neighbours smaller and dimmed)
                y: narrow ? "-50%" : `calc(-50% + ${ad === 0 ? 8 : -ad * 2}%)`,
                rotateY: narrow ? 0 : d * 22,
                scale: narrow ? (ad === 0 ? 1 : 0.86) : 0.92 + ad * 0.07,
                opacity: narrow ? (ad === 0 ? 1 : ad === 1 ? 0.55 : 0) : ad > 2 ? 0 : 1,
                zIndex: narrow ? 10 - ad : 10 + ad,
              }}
              transition={
                jump
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 140, damping: 24, mass: 0.9, opacity: { duration: 0.35 } }
              }
            >
              <Card p={p} active={d === 0} />
            </motion.button>
          );
        })}
      </div>

      <div className={`${wrap} mt-8 flex flex-col items-center gap-5 text-center`}>
        <div className="flex gap-3">
          <button onClick={() => go(-1)} aria-label="Previous piece" className="grid size-12 place-items-center rounded-full border border-ink/25 text-ink/50 transition-colors hover:border-ink hover:text-ink">
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 1L2 6l5 5M2 6h15" /></svg>
          </button>
          <button onClick={() => go(1)} aria-label="Next piece" className="grid h-12 w-20 place-items-center rounded-full bg-sun transition-colors hover:bg-pink">
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 1l5 5-5 5M16 6H1" /></svg>
          </button>
        </div>
        <motion.div key={cur.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="max-w-md">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45">{cur.category}</p>
          <p className="font-cond mt-2 text-3xl uppercase leading-none">{cur.title}</p>
          <p className="mt-2 text-sm text-ink/55">
            {cur.client}
            {cur.result && (
              <>
                {" · "}
                <span className="text-ink">{cur.result}</span>
              </>
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Case studies: every study on show, staggered photo cards; hover (or tap) wipes in the original ---------- */
function CaseCard({ c, i }: { c: (typeof site.caseStudies)[number]; i: number }) {
  const [alt, setAlt] = useState(false); // hover on desktop, tap on phones
  const [name, place] = c.client.split(", ");
  const { before, after, image, result } = c;
  const photos = !!(before && after);
  const state = alt ? "!translate-y-0 [clip-path:inset(0_0_0_0)]" : "";
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.9, delay: i * 0.1, ease }}
      className={`group w-[72vw] shrink-0 snap-center md:w-[44vw] lg:w-auto ${i === 1 ? "lg:mt-24" : ""}`}
    >
      <button
        onClick={() => setAlt((o) => !o)}
        onMouseLeave={() => setAlt(false)}
        aria-label={photos ? `Compare with the original photo: ${c.client}` : `Show the result: ${c.client}`}
        className="relative block aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-ink text-left"
      >
        {before && after ? (
          <>
            <Image src={after} alt={`${c.client}, finished`} fill sizes="(min-width: 1024px) 28vw, 78vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
            <div className={`absolute inset-0 [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[clip-path:inset(0_0_0_0)] ${state}`}>
              <Image src={before} alt={`${c.client}, original phone photo`} fill sizes="(min-width: 1024px) 28vw, 78vw" className="object-cover" />
            </div>
          </>
        ) : image && result ? (
          <>
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
              <Image src={image} alt={c.client} fill sizes="(min-width: 1024px) 28vw, 78vw" className="object-cover" />
            </div>
            <div className={`absolute inset-x-0 bottom-0 translate-y-full bg-char/95 p-6 text-white backdrop-blur-sm transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 md:p-7 ${state}`}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">{result.label}</p>
              <p className="mt-2 flex items-baseline gap-3 font-cond uppercase leading-none">
                <span className="text-3xl text-white/35 line-through decoration-1">{result.from}</span>
                <span className="text-2xl text-white/35">→</span>
                <span className="text-6xl text-pink">{result.to}</span>
              </p>
            </div>
          </>
        ) : null}
        {photos && (
          <span className="absolute left-4 top-4 rounded-full bg-char/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <span className={`group-hover:hidden ${alt ? "hidden" : ""}`}>Finished</span>
            <span className={`hidden group-hover:inline ${alt ? "!inline" : ""}`}>Original</span>
          </span>
        )}
      </button>
      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-pink">{c.field}</p>
      <div className="mt-2 flex items-baseline justify-between gap-4">
        <h3 className="font-cond text-3xl uppercase leading-none md:text-4xl">{name}</h3>
        <p className="shrink-0 text-xs uppercase tracking-[0.18em] text-white/40">{place}</p>
      </div>
      <p className="mt-2 max-w-sm font-serif text-xl italic leading-snug text-white/70">{c.teaser}</p>
    </motion.article>
  );
}

export function CaseStudy() {
  return (
    <section id="case-study" className="overflow-hidden bg-char py-24 text-white md:py-32">
      <div className={wrap}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.h2 {...reveal} className="font-cond text-[17vw] uppercase leading-[0.85] md:text-[8.4vw]">
            Case
            <br />
            studies
          </motion.h2>
          <motion.div {...reveal} className="flex flex-col gap-5 md:items-end md:pb-3 md:text-right">
            <p className="max-w-xs text-white/55">Three businesses, three different problems. Hover or tap a card to see what changed.</p>
            <Button href="/contact">Want something similar?</Button>
          </motion.div>
        </div>
      </div>

      <div className="relative mx-auto mt-14 max-w-[84rem] md:mt-20">
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:px-10 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:pb-0">
          {site.caseStudies.map((c, i) => (
            <CaseCard key={c.client} c={c} i={i} />
          ))}
        </div>
        {/* the ring badge sits over the corner of the middle card, like the reference's stamped ornaments */}
        <div aria-hidden className="pointer-events-none absolute left-[calc(50%+9vw)] top-6 hidden size-32 -translate-x-1/2 lg:block xl:left-[calc(50%+8rem)]">
          <RingText text={site.caseRing} className="size-full rounded-full bg-pink" textClass="fill-ink text-[10.5px] font-semibold uppercase tracking-[0.1em]">
            <span className="grid size-[40%] place-items-center rounded-full bg-ink">
              <Flower className="size-1/2 text-pink" />
            </span>
          </RingText>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services + process ---------- */
export function Services() {
  return (
    <section id="services" className="bg-white py-24 text-ink md:py-32">
      <div className={wrap}>
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <motion.h2 {...reveal} className="font-cond text-[14vw] uppercase leading-[0.88] md:text-[6.5vw]">
            Ways to work
            <br />
            together
          </motion.h2>
          <motion.p {...reveal} className="max-w-md text-ink/60 md:justify-self-end">
            Social media and content every month, paid ads that earn their budget, or one-off projects in SEO, AI, data and automation. Every quote is shaped around your business.
          </motion.p>
        </div>

        <motion.p {...reveal} className="mt-16 max-w-5xl font-serif text-[8.5vw] italic leading-[1.12] text-ink/45 md:mt-20 md:text-[3.6vw]">
          {site.process.map(([lead, verb, tail]) => (
            <span key={verb}>
              {lead}
              <span className="font-cond not-italic uppercase text-ink">{verb}</span>
              {tail}
            </span>
          ))}
        </motion.p>

        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 lg:hidden">Swipe to compare →</p>
        <div className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {site.services.map((s, i) => (
            <motion.article
              key={s.name}
              {...reveal}
              viewport={{ once: true, amount: 0 }}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className={`flex w-[74vw] shrink-0 snap-center flex-col rounded-3xl p-7 md:w-[46vw] md:p-8 lg:w-auto ${i === 1 ? "bg-pink" : "bg-ink/[0.04]"}`}
            >
              <Flower className={`size-8 ${i === 1 ? "text-ink" : "text-pink"}`} />
              <h3 className="font-cond mt-6 text-3xl uppercase">{s.name}</h3>
              <p className="mt-2 text-ink/70">{s.line}</p>
              <ul className="mt-6 space-y-1.5 text-sm text-ink/80">
                {s.includes.map((x) => (
                  <li key={x}>
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <p className="font-cond text-3xl uppercase leading-none">{s.term}</p>
                <p className={`mt-2 text-xs ${i === 1 ? "text-ink/60" : "text-ink/45"}`}>Quoted for your business after a short chat.</p>
              </div>
              <Button href="/contact" tone={i === 1 ? "ink" : "pink"} className="mt-5 w-full">
                {s.cta}
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials: flower-shaped cards ---------- */
const flowerMask =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cg%3E%3Ccircle cx='50' cy='24' r='24'/%3E%3Ccircle cx='74.7' cy='42' r='24'/%3E%3Ccircle cx='65.3' cy='71' r='24'/%3E%3Ccircle cx='34.7' cy='71' r='24'/%3E%3Ccircle cx='25.3' cy='42' r='24'/%3E%3Ccircle cx='50' cy='50' r='26'/%3E%3C/g%3E%3C/svg%3E\")";

function Bloom({ q, pink, className = "" }: { q: (typeof site.testimonials)[number]; pink?: boolean; className?: string }) {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease }}
      className={`relative aspect-square w-[min(64vw,19rem)] transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-30 hover:rotate-0 hover:scale-[1.04] drop-shadow-[0_18px_30px_rgba(0,0,0,0.08)] ${className}`}
    >
      <div
        className={`grid size-full place-items-center px-[24%] text-center lg:px-[20%] ${pink ? "bg-pink" : "bg-white"}`}
        style={{ maskImage: flowerMask, WebkitMaskImage: flowerMask, maskSize: "contain", WebkitMaskSize: "contain" }}
      >
        <div>
          <p aria-label="5 stars" className="text-[13px] tracking-[0.18em]">★★★★★</p>
          <blockquote className="mt-2 text-[10.5px] font-medium uppercase leading-snug md:mt-3 md:text-[12px]">{q.quote}</blockquote>
          <span className="mx-auto mt-3 grid size-9 place-items-center rounded-lg bg-ink text-xs font-bold text-pink">
            {q.name
              .split(" ")
              .map((w) => w[0].toUpperCase())
              .join("")}
          </span>
          <figcaption className="mt-2 text-[13px] font-bold uppercase">{q.name}</figcaption>
        </div>
      </div>
    </motion.figure>
  );
}

export function Testimonials() {
  const [a, b, c] = site.testimonials;
  return (
    <section className="overflow-hidden bg-white pb-20 pt-2 text-ink md:pb-32 md:pt-6">
      <div className="md:hidden">
        <motion.h2 {...reveal} className="font-cond px-5 text-center text-[15.5vw] uppercase leading-[0.85]">
          Testimonials
        </motion.h2>
        <div className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[18vw] pb-6 [scrollbar-width:none]">
          {site.testimonials.map((q, i) => (
            <Bloom key={q.name} q={q} pink={i === 1} className="shrink-0 snap-center" />
          ))}
        </div>
      </div>
      <div className={`${wrap} relative hidden flex-col items-center md:flex`}>
        <Bloom q={a} className="z-10 -rotate-3 lg:rotate-0" />
        <motion.h2 {...reveal} className="font-cond relative z-20 -mt-6 text-center text-[19vw] uppercase leading-[0.85] md:-mt-10 lg:z-auto lg:-mt-16 lg:text-[13.5vw]">
          Testimonials
        </motion.h2>
        <div className="mt-2 flex w-full items-start justify-center md:-mt-8 md:gap-6 lg:-mt-10 lg:justify-between lg:gap-0 lg:px-[6%]">
          <Bloom q={b} className="z-10 rotate-[-6deg] lg:mt-6 lg:rotate-0" />
          <Bloom q={c} pink className="-ml-[22vw] mt-[26vw] rotate-[7deg] md:ml-0 md:mt-12 lg:-mt-16 lg:rotate-0" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer id="contact" className="relative isolate overflow-hidden bg-black text-white">
      <div className={`${wrap} relative z-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-16 md:pt-20`}>
        <motion.p {...reveal} className="font-cond text-5xl uppercase text-pink md:text-7xl">
          Have something
        </motion.p>
        <Logo className="order-first mb-5 w-full md:order-none md:mb-0 md:w-auto" />
        <motion.p {...reveal} className="font-cond text-5xl uppercase text-pink md:text-7xl">
          to make?
        </motion.p>
      </div>

      {/* portrait stands on the footer's bottom edge */}
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-[53%] z-0 hidden h-[52vw] w-[41.6vw] -translate-x-1/2 md:block">
        <Image src={site.footerImage} alt="" fill sizes="42vw" className="object-contain object-bottom" />
      </div>
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-[-8vw] z-0 h-[96vw] w-[70vw] md:hidden">
        <Image src={site.footerImage} alt="" fill sizes="70vw" className="object-contain object-bottom" />
      </div>
      <div className={`${wrap} relative grid gap-12 pb-[28vw] pt-12 md:grid-cols-[1fr_1.2fr_1fr] md:pb-[23vw] md:pt-16`}>
        <div className="relative z-20 flex flex-col justify-between gap-10">
          <div className="relative w-max">
            {/* hairlines through the badge, same language as the hero; they fade out before any text or the portrait */}
            <span aria-hidden className="absolute right-full top-1/2 hidden h-px w-[12vw] bg-gradient-to-l from-pink/45 to-transparent md:block" />
            <span aria-hidden className="absolute left-full top-1/2 hidden h-px w-[9vw] bg-gradient-to-r from-pink/45 to-transparent md:block" />
            <span aria-hidden className="absolute bottom-full left-1/2 hidden h-12 w-px bg-gradient-to-t from-pink/45 to-transparent md:block" />
            <span aria-hidden className="absolute left-[calc(100%+4.5vw)] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
              <Flower className="size-3.5 text-pink" petal={0.32} />
            </span>
            <a href={`mailto:${site.email}`} aria-label="Email me" className="block size-32 md:size-36">
              <RingText text="START A CONVERSATION • START A CONVERSATION • " className="size-full rounded-full bg-pink" textClass="fill-ink text-[15px] font-semibold uppercase tracking-[0.1em]">
                <span className="grid size-[42%] place-items-center rounded-full bg-ink">
                  <Flower className="size-1/2 text-pink" />
                </span>
              </RingText>
            </a>
          </div>
          <div className="max-w-xs text-white/60">
            <p>{site.contact.text}</p>
            <a href={`mailto:${site.email}`} className="mt-4 block text-white underline-offset-4 hover:underline">
              {site.email}
            </a>
          </div>
        </div>

        <div aria-hidden className="hidden md:block" />

        <div className="relative z-20 flex flex-col gap-8 md:items-end md:text-right">
          <nav className="flex flex-col gap-3 text-2xl uppercase">
            {nav.map(([l, h]) => (
              <Link key={h} href={h} className="transition-[color,translate] duration-300 hover:-translate-x-1.5 hover:text-pink max-md:hover:translate-x-1.5">
                {l}
              </Link>
            ))}
          </nav>
          <div className="relative flex gap-2">
            <span aria-hidden className="absolute right-full top-1/2 mr-4 hidden h-px w-[7vw] bg-gradient-to-l from-pink/45 to-transparent lg:block" />
            {(
              [
                [site.instagram, "Instagram", "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm5.75-.75a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"],
                [site.linkedin, "LinkedIn", "M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 6h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21h-4z"],
                [`mailto:${site.email}`, "Email", "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.4 2L12 12.3 19.6 7H4.4Z"],
              ] as const
            ).map(([h, l, d]) => (
              <a key={l} href={h} aria-label={l} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="grid size-10 place-items-center rounded-lg bg-white/10 transition-colors hover:bg-pink hover:text-ink">
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
                  <path d={d} fillRule="evenodd" />
                </svg>
              </a>
            ))}
          </div>
          <p className="max-w-[40vw] text-xs leading-relaxed text-white/40 md:max-w-none">
            © {site.year} {site.fullName}. {site.footerLine}
          </p>
        </div>
      </div>

      <ParticleText text={site.name.toUpperCase()} fontClass="font-grunge" className="absolute inset-x-[1%] -bottom-[0.7vw] z-10 h-[19vw]" />
    </footer>
  );
}
