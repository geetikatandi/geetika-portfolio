"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useScroll, useTransform } from "motion/react";
import { site, type Piece } from "@/content";
import { Flower, RingText } from "./Ornaments";
import Button from "./Button";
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
  const w = site.work;
  // reference layout: two cards high on the right beside line 2, two low on the left under line 3
  const cards = [
    { src: w[1].image, cls: "right-[15.5%] top-[30%]", y: down },
    { src: w[3].image, cls: "right-0 top-[30%]", y: up },
    { src: w[2].image, cls: "left-0 top-[74%]", y: up },
    { src: w[0].image, cls: "left-[15.5%] top-[78%]", y: down },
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
    <section ref={ref} className="overflow-hidden bg-white pb-24 text-ink lg:pb-[19vw]">
      <div className={`${wrap} relative`}>
        <h2 className="font-cond relative z-10 text-[15vw] uppercase leading-[0.92] md:text-[8.4vw]">
          <span className="block lg:pl-[22%]">{line(l1, 0)}</span>
          <span className="block lg:w-[58%] lg:text-right">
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
            className={`absolute hidden aspect-[3/4] w-[14%] overflow-hidden rounded-2xl transition-[scale,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:-rotate-2 hover:scale-105 lg:block ${c.cls}`}
          >
            <Image src={c.src} alt="" fill sizes="14vw" className="object-cover" />
          </motion.div>
        ))}
        {/* phones/tablets: prints scattered on a table */}
        <div aria-hidden className="relative mt-8 h-[92vw] md:h-[58vw] lg:hidden">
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

/* ---------- Skills: flower stepper ---------- */
function Count({ to }: { to: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(n, to, { duration: 0.8, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, inView]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}%
    </span>
  );
}

export function Skills() {
  const [i, setI] = useState(0);
  const s = site.skills[i];
  const last = site.skills.length - 1;
  const next = site.skills[(i + 1) % site.skills.length];
  return (
    <section className="bg-char text-white">
      <div className={`${wrap} py-14 md:py-16`}>
        <motion.h2 {...reveal} className="text-base font-bold uppercase tracking-wide md:text-xl">
          Skills &amp; expertise
        </motion.h2>
        <div className="relative mt-10 flex items-center justify-between md:mt-12">
          <span aria-hidden className="absolute inset-x-8 top-1/2 h-3 -translate-y-1/2 rounded-full bg-white/[0.07]" />
          <motion.span
            aria-hidden
            className="absolute left-8 top-1/2 h-3 -translate-y-1/2 rounded-full bg-pink"
            animate={{ width: `calc((100% - 4rem) * ${i / last})` }}
            transition={{ duration: 0.6, ease }}
          />
          {site.skills.map((k, j) => (
            <button key={k.name} onClick={() => setI(j)} aria-label={k.name} aria-pressed={j === i} className="group relative z-10 grid size-16 place-items-center md:size-28">
              <span className="pointer-events-none absolute bottom-full mb-1 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink opacity-0 translate-y-1 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {k.name}
              </span>
              <Flower
                className={`transition-all duration-500 ${
                  j === i ? "size-16 text-pink md:size-28" : j < i ? "size-9 text-pink group-hover:scale-110 md:size-14" : "size-9 text-[#4d4646] group-hover:scale-110 group-hover:text-[#6b6060] md:size-14"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="border-t border-dashed border-white/15">
        <div className={`${wrap} grid items-center gap-6 py-12 md:grid-cols-[auto_1fr] md:gap-20 md:py-14`}>
          <p className="font-cond text-[30vw] leading-[0.8] text-pink md:text-[12rem]">
            <Count key={s.name} to={s.level} />
          </p>
          <motion.div key={s.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease }}>
            <p className="font-cond text-4xl uppercase leading-none md:text-6xl">{s.name}</p>
            <p className="font-cond mt-3 text-2xl uppercase text-white/35 md:text-3xl">{next.name}</p>
            <p className="mt-4 text-sm text-white/50">{s.detail}</p>
          </motion.div>
        </div>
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
    <div className="relative size-full overflow-hidden rounded-3xl bg-ink/5">
      <Image src={p.image} alt={`${p.title}, ${p.client}`} fill sizes="(min-width: 768px) 22vw, 60vw" className="object-cover" />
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
            A few recent pieces. Real photos, real clients, plus what I made with AI.
          </motion.p>
        </div>
        <motion.h2 {...reveal} className="font-cond mt-10 text-right text-[16vw] uppercase leading-[0.85] md:pr-[8%] md:text-[8.4vw]">
          Selected work
        </motion.h2>
      </div>

      {/* concave wall: centre card sits back (smaller, lower), outer cards come forward and turn in */}
      <div
        className="relative mt-10 h-[124vw] touch-pan-y [perspective:1400px] md:h-[52vw] lg:h-[34vw]"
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
              className={`absolute left-1/2 top-1/2 aspect-[3/4] h-[78%] origin-center outline-offset-4 ${d === 0 ? "cursor-default" : "cursor-pointer [&>div]:transition-[filter] [&>div]:duration-300 hover:[&>div]:brightness-110"}`}
              animate={{
                x: `calc(-50% + ${d * 112}%)`,
                y: `calc(-50% + ${ad === 0 ? 8 : -ad * 2}%)`,
                rotateY: d * 22,
                scale: 0.86 + ad * 0.12,
                opacity: ad > 2 ? 0 : 1,
                zIndex: 10 + ad,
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
        <motion.p key={cur.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-ink/50">
          <span className="font-semibold text-ink">{cur.title}</span> · {cur.client} · {cur.category}
        </motion.p>
      </div>
    </section>
  );
}

/* ---------- Case studies: ring stamped over a giant client name (same move as the hero), magazine-style pagination ---------- */
export function CaseStudy() {
  const list = site.caseStudies;
  const n = list.length;
  const [k, setK] = useState(0);
  const c = list[k];
  const [name, place] = c.client.split(", ");
  const [pos, setPos] = useState(50);
  const ring = useRef<HTMLDivElement>(null);
  const seen = useInView(ring, { once: true, amount: 0.6 });
  const touched = useRef(false);
  // one gentle sweep when it first comes into view, so people know the image is draggable
  useEffect(() => {
    if (!seen || touched.current) return;
    const a = animate(50, [50, 30, 68, 50], { duration: 2.2, delay: 0.3, ease: "easeInOut", onUpdate: (v) => !touched.current && setPos(v) });
    return () => a.stop();
  }, [seen]);
  const go = (j: number) => {
    touched.current = true;
    setK((j + n) % n);
    setPos(50);
  };
  const pad = (x: number) => String(x).padStart(2, "0");
  const prev = list[(k - 1 + n) % n].client.split(",")[0];
  const next = list[(k + 1) % n].client.split(",")[0];

  return (
    <section id="case-study" className="overflow-hidden bg-char pb-16 pt-20 text-white md:pb-20 md:pt-28">
      <div className={`${wrap} flex items-baseline justify-between text-xs font-semibold uppercase tracking-[0.2em]`}>
        <p className="text-pink">Case studies</p>
        <p className="tabular-nums text-white/40">
          {pad(k + 1)} / {pad(n)}
        </p>
      </div>

      {/* the word sits behind; the ring is a dark stamp in front of it, like the hero portrait */}
      <div className="mt-6 flex flex-col items-center md:mt-8" style={{ fontSize: `min(22vw, ${190 / name.length}vw)` }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.h2
            key={k}
            initial={{ opacity: 0, y: "0.15em" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-0.1em" }}
            transition={{ duration: 0.5, ease }}
            className="font-cond whitespace-nowrap px-[2vw] text-center uppercase leading-[0.8]"
          >
            {name}
          </motion.h2>
        </AnimatePresence>
        <div ref={ring} className="relative z-10 aspect-square w-[82vw] rounded-full bg-char md:w-[48vw] lg:w-[min(28vw,30rem)]" style={{ marginTop: "-0.46em" }}>
          <RingText text={site.caseRing} className="absolute inset-0" textClass="fill-white font-cond text-[15.5px] uppercase tracking-[0.06em]" />
          <div className="absolute inset-[18%] select-none overflow-hidden rounded-full bg-ink">
            <AnimatePresence initial={false}>
              <motion.div key={k} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease }} className="absolute inset-0">
                <Image src={c.after} alt={`After: ${c.client}`} fill sizes="(min-width: 1024px) 24rem, 60vw" className="object-cover" />
                <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                  <Image src={c.before} alt={`Before: ${c.client}`} fill sizes="(min-width: 1024px) 24rem, 60vw" className="object-cover" />
                </div>
              </motion.div>
            </AnimatePresence>
            <span aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
              <span className="absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-pink text-ink">
                <svg width="16" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 1L1 5l4 4M13 1l4 4-4 4" /></svg>
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onPointerDown={() => (touched.current = true)}
              onChange={(e) => {
                touched.current = true;
                setPos(+e.target.value);
              }}
              aria-label="Drag to compare the original photo and the finished version"
              className="absolute inset-0 size-full cursor-ew-resize opacity-0"
            />
          </div>
        </div>
      </div>

      <div className={`${wrap} mt-8 grid items-center gap-6 text-center md:mt-10 lg:grid-cols-[1fr_1.6fr_1fr] lg:text-left`}>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
          {place} <span className="text-white/20">·</span> drag to compare
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={k}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.45, ease }}
            className="mx-auto max-w-xl text-center font-serif text-[1.65rem] italic leading-snug text-white/85 md:text-[2rem]"
          >
            {c.teaser}
          </motion.p>
        </AnimatePresence>
        <div className="flex justify-center lg:justify-end">
          <Button href="#contact">Want something similar?</Button>
        </div>
      </div>

      {n > 1 && (
        <div className={`${wrap} mt-14 md:mt-16`}>
          <div className="flex items-end justify-between gap-6 border-t border-white/10 pt-6">
            <button onClick={() => go(k - 1)} className="group text-left">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">← Previous</span>
              <span className="font-cond mt-1 block text-2xl uppercase text-white/60 transition-[color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1 group-hover:text-pink md:text-4xl">
                {prev}
              </span>
            </button>
            <button onClick={() => go(k + 1)} className="group text-right">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">Next case →</span>
              <span className="font-cond mt-1 block text-2xl uppercase text-white/60 transition-[color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-pink md:text-4xl">
                {next}
              </span>
            </button>
          </div>
        </div>
      )}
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
            Monthly content, full social media support, or one-off AI and video projects. Every quote lists exactly what’s included.
          </motion.p>
        </div>

        <ol className="mt-14 grid gap-6 border-y border-ink/10 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {site.process.map((p, i) => (
            <motion.li key={p.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="flex gap-3">
              <span className="font-cond text-3xl text-pink">0{i + 1}</span>
              <div>
                <p className="font-bold uppercase">{p.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/60">{p.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 lg:hidden">Swipe to compare →</p>
        <div className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {site.services.map((s, i) => (
            <motion.article
              key={s.name}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className={`flex w-[82vw] shrink-0 snap-center flex-col rounded-3xl p-7 md:w-[46vw] md:p-8 lg:w-auto ${i === 1 ? "bg-pink" : "bg-ink/[0.04]"}`}
            >
              <Flower className={`size-8 ${i === 1 ? "text-ink" : "text-pink"}`} />
              <h3 className="font-cond mt-6 text-3xl uppercase">{s.name}</h3>
              <p className="mt-2 text-ink/70">{s.line}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {s.includes.map((x) => (
                  <li key={x} className="border-t border-ink/10 pt-2">
                    {x}
                  </li>
                ))}
              </ul>
              <p className="font-cond mt-auto pt-10 text-4xl uppercase">{s.price}</p>
              <Button href="#contact" tone={i === 1 ? "ink" : "pink"} className="mt-5 w-full">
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
    <section className="overflow-hidden bg-white pb-24 pt-16 text-ink md:pb-32 md:pt-24">
      <div className={`${wrap} relative flex flex-col items-center`}>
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
      <div className={`${wrap} relative z-20 flex flex-wrap items-center justify-between gap-6 pt-16 md:pt-20`}>
        <motion.p {...reveal} className="font-cond text-5xl uppercase text-pink md:text-7xl">
          Have something
        </motion.p>
        <Logo className="order-first md:order-none" />
        <motion.p {...reveal} className="font-cond text-5xl uppercase text-pink md:text-7xl">
          to make?
        </motion.p>
      </div>

      {/* portrait stands on the footer's bottom edge */}
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 z-0 hidden h-[40vw] w-[32vw] -translate-x-1/2 md:block">
        <Image src={site.footerImage} alt="" fill sizes="32vw" className="object-contain object-bottom" />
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
              <a key={h} href={h} className="transition-[color,translate] duration-300 hover:-translate-x-1.5 hover:text-pink max-md:hover:translate-x-1.5">
                {l}
              </a>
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
