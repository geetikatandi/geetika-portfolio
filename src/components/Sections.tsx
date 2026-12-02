"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "motion/react";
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
        className="relative mt-10 h-[104vw] touch-pan-y [perspective:1400px] md:h-[52vw] lg:h-[34vw]"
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
              className={`absolute left-1/2 top-1/2 aspect-[3/4] h-[68%] origin-center md:h-[78%] outline-offset-4 ${d === 0 ? "cursor-default" : "cursor-pointer [&>div]:transition-[filter] [&>div]:duration-300 hover:[&>div]:brightness-110"}`}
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

/* ---------- Case studies: every study on show, staggered photo cards; hover (or tap) wipes in the original ---------- */
function CaseCard({ c, i }: { c: (typeof site.caseStudies)[number]; i: number }) {
  const [orig, setOrig] = useState(false);
  const [name, place] = c.client.split(", ");
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.9, delay: i * 0.1, ease }}
      className={`group w-[72vw] shrink-0 snap-center md:w-[44vw] lg:w-auto ${i === 1 ? "lg:mt-24" : ""}`}
    >
      <button
        onClick={() => setOrig((o) => !o)}
        onMouseLeave={() => setOrig(false)}
        aria-label={`${orig ? "Show finished version" : "Show original photo"}: ${c.client}`}
        className="relative block aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-ink"
      >
        <Image src={c.after} alt={`${c.client}, finished`} fill sizes="(min-width: 1024px) 28vw, 78vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
        <div
          className={`absolute inset-0 transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[clip-path:inset(0_0_0_0)] ${orig ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]"}`}
        >
          <Image src={c.before} alt={`${c.client}, original phone photo`} fill sizes="(min-width: 1024px) 28vw, 78vw" className="object-cover" />
        </div>
        <span className="absolute bottom-4 left-4 rounded-full bg-char/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          <span className={`group-hover:hidden ${orig ? "hidden" : ""}`}>Finished</span>
          <span className={`hidden group-hover:inline ${orig ? "!inline" : ""}`}>Original</span>
        </span>
      </button>
      <div className="mt-5 flex items-baseline justify-between gap-4">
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
            <p className="max-w-xs text-white/55">Real photos from real businesses, and what they became. Hover a photo to see the original.</p>
            <Button href="#contact">Want something similar?</Button>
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
            Monthly content, full social media support, or one-off AI and video projects. Every quote lists exactly what’s included.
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
