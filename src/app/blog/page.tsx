import type { Metadata } from "next";
import { BlogIndex } from "@/components/Blog";
import { getPosts, meta } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog: practical marketing guides for small businesses",
  description: "Plain-English guides on social media, paid ads, Google reviews, local SEO, AI and automation, written for people who run businesses.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main>
      <header className="bg-char pb-14 pt-36 text-white md:pb-20 md:pt-44">
        <div className="mx-auto max-w-[84rem] px-5 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink">The blog</p>
          <div className="mt-4 grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-end">
            <h1 className="font-serif text-[3.4rem] leading-[0.98] md:text-[6.2rem]">
              Practical marketing,
              <br />
              <span className="italic text-white/70">in plain English.</span>
            </h1>
            <p className="max-w-sm leading-relaxed text-white/60 md:justify-self-end md:pb-3">
              Guides on social media, ads, Google, AI and automation for people who run businesses. No jargon, no fluff, things you can do this week.
            </p>
          </div>
        </div>
      </header>
      <BlogIndex posts={getPosts().map(meta)} />
    </main>
  );
}
