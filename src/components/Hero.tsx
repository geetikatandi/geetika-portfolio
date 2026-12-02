"use client";
import { getImageProps } from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { site } from "@/content";
import { Flower, RingText } from "./Ornaments";
import ParticleText from "./ParticleText";

const ease = [0.16, 1, 0.3, 1] as const;

const shared = { alt: `Portrait of ${site.fullName}`, width: 1122, height: 1402, loading: "eager", fetchPriority: "high" } as const;
const { srcSet: desktopSrc } = getImageProps({ ...shared, src: site.heroImageDesktop, sizes: "50vw" }).props;
const { props: img } = getImageProps({ ...shared, src: site.heroImage, sizes: "(min-width: 768px) 90vw, 140vw" });

/**
 * Intro choreography (starts only once the portrait has loaded, so nothing pops in out of order):
 *   0.00s portrait rises from below
 *   0.15s the big word assembles from dust behind her
 *   0.45s kicker slides in
 *   0.75s subline / crosshair, 0.85s Real./Imagined., 0.95s badge
 */
export default function Hero() {
  const h = site.hero;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1600); // safety net if onLoad never fires
    return () => clearTimeout(t);
  }, []);
  const show = (delay: number, from: Record<string, number> = { opacity: 0, y: 18 }) => ({
    initial: from,
    animate: ready ? { opacity: 1, x: 0, y: 0, scale: 1 } : from,
    transition: { duration: 1, delay, ease },
  });

  return (
    <section id="top" className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-char text-white">
      <motion.p
        {...show(0.45, { opacity: 0, x: -24 })}
        className="absolute left-[4%] top-[13%] z-0 text-[9.5vw] font-normal uppercase leading-none tracking-[-0.01em] md:top-[18%] md:text-[5.2vw]"
      >
        {h.kicker}
      </motion.p>

      <h1 className="sr-only">
        {site.fullName}, {site.role}
      </h1>
      {ready && (
        <ParticleText
          text={h.word}
          fontClass="font-grunge"
          className="pointer-events-none absolute inset-x-[2%] top-[calc(13%+11vw)] z-0 h-[19vw] md:top-[calc(18%+6.4vw)] md:h-[17.5vw]"
        />
      )}

      {/* portrait: soft fade on the sides and top only, so she runs cleanly off the bottom edge */}
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 70 }}
        transition={{ duration: 1.25, ease }}
        className="absolute bottom-0 left-1/2 top-[calc(13%+17vw)] z-10 w-[138vw] -translate-x-1/2 [-webkit-mask-composite:source-in] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_16%,#000_84%,transparent),linear-gradient(to_bottom,transparent,#000_12%)] md:top-[calc(18%+6vw)] md:w-[88vw] lg:top-[20%] lg:w-[46vw]"
      >
        {/* art direction: a roomier crop on desktop, the closer one on tablets/phones; each device downloads only its own */}
        <picture>
          <source media="(min-width: 1024px)" srcSet={desktopSrc} />
          <img
            {...img}
            ref={(el) => {
              if (el?.complete && el.naturalWidth) setReady(true);
            }}
            onLoad={() => setReady(true)}
            className="absolute inset-0 size-full object-contain object-bottom"
          />
        </picture>
      </motion.div>

      {/* large screens: one column under the word. Lines stay in the gap, never over text or her */}
      <div className="absolute bottom-[9%] left-[8%] top-[calc(18%+23.9vw+28px)] z-20 hidden w-[min(16rem,17vw)] flex-col lg:flex">
        <motion.p {...show(0.75)} className="text-sm leading-relaxed text-white/60">
          {h.subline}
        </motion.p>
        <motion.div {...show(0.8, { opacity: 0 })} aria-hidden className="relative min-h-10 flex-1">
          <span className="absolute inset-y-4 left-[45%] w-px bg-gradient-to-b from-transparent via-pink/45 to-transparent" />
          <span className="absolute left-[-8vw] top-1/2 h-px w-[calc(100%+8vw)] bg-gradient-to-r from-transparent via-pink/45 to-transparent" />
          <span className="absolute left-[45%] top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Flower className="size-4 text-pink" petal={0.32} />
          </span>
        </motion.div>
        <motion.p {...show(0.85)} className="text-[2.4vw] font-normal uppercase leading-[1.05] text-white">
          {h.pair[0]}
          <br />
          {h.pair[1]}
        </motion.p>
      </div>

      {/* phones/tablets: dark fade at the bottom carries the subline + pair over the portrait */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[42%] bg-gradient-to-t from-char via-char/80 to-transparent lg:hidden" />
      <motion.div {...show(0.75)} className="absolute bottom-[calc(5%+21vw)] left-5 z-20 w-[58vw] md:bottom-[calc(8%+11vw)] md:left-[6%] md:w-[40vw] lg:hidden">
        <p className="text-[13px] leading-relaxed text-white/70 md:text-sm">{h.subline}</p>
        <div aria-hidden className="relative mt-4 h-px w-[calc(100%+20px)] -translate-x-5 bg-gradient-to-r from-transparent via-pink/60 to-transparent">
          <span className="absolute left-[38%] top-1/2 -translate-y-1/2">
            <Flower className="size-3.5 text-pink" petal={0.32} />
          </span>
        </div>
      </motion.div>
      <motion.p
        {...show(0.85)}
        className="absolute bottom-[5%] left-5 z-20 text-[9vw] font-normal uppercase leading-[1.02] md:bottom-[8%] md:left-[6%] md:text-[4vw] lg:hidden"
      >
        {h.pair[0]}
        <br />
        {h.pair[1]}
      </motion.p>

      <motion.div
        {...show(0.95, { opacity: 0, scale: 0.6 })}
        className="group absolute bottom-[19%] right-4 z-20 size-[26vw] md:bottom-[8%] md:right-[6%] md:size-28 lg:bottom-auto lg:left-[86%] lg:right-auto lg:top-[calc(18%+23.9vw+16px)] lg:size-36 lg:-translate-x-1/2"
      >
        <span aria-hidden className="absolute left-1/2 top-full hidden h-[60vh] w-px bg-gradient-to-b from-pink/45 to-transparent lg:block" />
        <span aria-hidden className="absolute right-full top-1/2 hidden h-px w-[4vw] bg-gradient-to-l from-pink/45 to-transparent lg:block" />
        <span aria-hidden className="absolute left-full top-1/2 hidden h-px w-[14vw] bg-gradient-to-r from-pink/45 to-transparent lg:block" />
        <RingText
          text={h.badge}
          className="size-full rounded-full bg-pink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
          textClass="fill-ink text-[15px] font-semibold uppercase tracking-[0.12em]"
        >
          <span className="grid size-[42%] place-items-center rounded-full bg-ink">
            <Flower className="size-1/2 text-pink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[144deg]" />
          </span>
        </RingText>
      </motion.div>
    </section>
  );
}
