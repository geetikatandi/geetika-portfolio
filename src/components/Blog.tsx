"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { PostMeta as Post } from "@/lib/posts";
import { fmtDate } from "@/lib/date";
import { site } from "@/content";
import { Flower } from "./Ornaments";
import Button from "./Button";

const ease = [0.16, 1, 0.3, 1] as const;

/** One article as a publication-style row: meta | headline + summary | thumbnail. */
export function PostRow({ p }: { p: Post }) {
  return (
    <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[1fr_6.5rem] gap-5 border-t border-ink/10 py-8 md:grid-cols-[9rem_1fr_13rem] md:gap-8 md:py-10">
      <div className="col-span-2 text-xs md:col-span-1 md:pt-2">
        <p className="font-semibold uppercase tracking-[0.16em] text-pink">{p.category}</p>
        <p className="mt-1 text-ink/45">
          {fmtDate(p.date)} · {p.read} min
        </p>
      </div>
      <div className="col-start-1 row-start-2 md:col-start-auto md:row-start-auto">
        <h3 className="font-serif text-[1.65rem] leading-[1.12] text-ink decoration-pink decoration-2 underline-offset-[6px] group-hover:underline md:text-[2.1rem]">{p.title}</h3>
        <p className="mt-3 line-clamp-2 leading-relaxed text-ink/60 md:line-clamp-none">{p.excerpt}</p>
      </div>
      <div className="relative col-start-2 row-start-2 aspect-square self-start overflow-hidden rounded-xl bg-ink/5 md:col-start-auto md:row-start-auto md:aspect-[4/3] md:rounded-2xl">
        <Image src={p.image} alt="" fill sizes="(min-width: 768px) 13rem, 6.5rem" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
      </div>
    </Link>
  );
}

export function BlogIndex({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    posts.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return [["All", posts.length] as const, ...Array.from(m.entries())];
  }, [posts]);
  const list = posts.filter((p) => (cat === "All" || p.category === cat) && (q === "" || `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase())));
  const [lead, ...rest] = list;

  return (
    <section className="bg-white pb-24 pt-14 text-ink md:pb-32 md:pt-20">
      <div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
        {/* sidebar first in the DOM so phones get search + topics before the list */}
        <aside className="lg:order-2">
          <div className="space-y-10 lg:sticky lg:top-28">
            <label className="block">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45">Search</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Reviews, ads, Instagram…"
                className="mt-2 w-full border-b border-ink/20 bg-transparent py-2.5 text-lg outline-none transition-colors placeholder:text-ink/30 focus:border-pink"
              />
            </label>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45">Topics</p>
              <ul className="mt-3 flex gap-x-5 gap-y-1 overflow-x-auto pb-1 [scrollbar-width:none] lg:block lg:space-y-1 lg:overflow-visible">
                {counts.map(([c, n]) => (
                  <li key={c} className="shrink-0">
                    <button onClick={() => setCat(c)} aria-pressed={cat === c} className={`flex w-full items-baseline justify-between gap-3 py-1 text-left transition-colors ${cat === c ? "text-ink" : "text-ink/45 hover:text-ink"}`}>
                      <span className="flex items-center gap-2">
                        <Flower className={`size-3 text-pink transition-opacity ${cat === c ? "opacity-100" : "opacity-0"}`} />
                        {c}
                      </span>
                      <span className="text-xs text-ink/35">{n}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden rounded-[1.5rem] bg-[#f7f4f1] p-6 lg:block">
              <div className="flex items-center gap-3">
                <span className="relative size-12 overflow-hidden rounded-full bg-pink">
                  <Image src={site.heroImage} alt={""} fill sizes="96px" className="origin-[50%_52%] scale-[2.2] object-cover object-center" />
                </span>
                <p className="font-cond text-xl uppercase leading-none">{site.fullName}</p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">I write these for owners who’d like to do more of their own marketing. When you’d rather hand it over, I’m here.</p>
              <Button href="/contact" size="sm" tone="ink" className="mt-5">
                Work with me
              </Button>
            </div>
          </div>
        </aside>

        <div className="lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div key={cat + q} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
              {!lead ? (
                <p className="py-20 font-serif text-3xl italic text-ink/50">Nothing on that yet. Try another word, or ask me directly.</p>
              ) : (
                <>
                  <Link href={`/blog/${lead.slug}`} className="group block">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-ink/5">
                      <Image src={lead.image} alt="" fill priority sizes="(min-width: 1024px) 60vw, 92vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
                      <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]">Latest</span>
                    </div>
                    <p className="mt-6 text-xs">
                      <span className="font-semibold uppercase tracking-[0.16em] text-pink">{lead.category}</span>
                      <span className="text-ink/45">
                        {" "}
                        · {fmtDate(lead.date)} · {lead.read} min read
                      </span>
                    </p>
                    <h2 className="mt-3 max-w-3xl font-serif text-[2.3rem] leading-[1.05] decoration-pink decoration-2 underline-offset-[8px] group-hover:underline md:text-[3.4rem]">{lead.title}</h2>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/60">{lead.excerpt}</p>
                  </Link>
                  {rest.length > 0 && (
                    <div className="mt-16">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45">More guides</p>
                      <div className="mt-4">
                        {rest.map((p) => (
                          <PostRow key={p.slug} p={p} />
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
