import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import remarkBlocks from "@/lib/remarkBlocks";
import { fmtDate, getPost, getPosts, meta, slugify } from "@/lib/posts";
import { site } from "@/content";
import { abs, person } from "@/lib/seo";
import { PostRow } from "@/components/Blog";
import { ReadingProgress, Share, Toc } from "@/components/BlogUI";
import { Flower } from "@/components/Ornaments";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: { absolute: p.seoTitle },
    description: p.excerpt,
    keywords: p.tags,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${p.slug}`,
      title: p.seoTitle,
      description: p.excerpt,
      publishedTime: p.date,
      modifiedTime: p.updated ?? p.date,
      authors: [site.fullName],
      tags: p.tags,
    },
    twitter: { card: "summary_large_image", title: p.seoTitle, description: p.excerpt },
  };
}

const text = (n: ReactNode): string =>
  typeof n === "string" || typeof n === "number"
    ? String(n)
    : Array.isArray(n)
      ? n.map(text).join("")
      : n && typeof n === "object" && "props" in n
        ? text((n as { props: { children?: ReactNode } }).props.children)
        : "";

// Markdown → the journal's typography
const md: Components = {
  h2: ({ children }) => (
    <h2 id={slugify(text(children))} className="mt-16 scroll-mt-28 font-serif text-[2rem] leading-[1.1] text-ink md:text-[2.5rem]">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-10 text-xl font-semibold text-ink md:text-2xl">{children}</h3>,
  p: ({ node, children, ...rest }) => {
    const kids = node?.children ?? [];
    const onlyImages = kids.length > 0 && kids.every((c) => (c.type === "element" && c.tagName === "img") || (c.type === "text" && !c.value.trim()));
    if (onlyImages) return <>{children}</>;
    if ("data-label" in rest) return <p data-label="" className="font-semibold text-ink">{children}</p>;
    return <p className="mt-5 text-[1.075rem] leading-[1.8] text-ink/80 md:text-lg">{children}</p>;
  },
  ul: ({ children }) => (
    <ul className="mt-5 space-y-2.5 text-[1.075rem] leading-[1.7] text-ink/80 md:text-lg [&>li]:relative [&>li]:pl-7 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.05em] [&>li]:before:text-pink [&>li]:before:content-['✿']">
      {children}
    </ul>
  ),
  ol: ({ children }) => <ol className="mt-5 list-decimal space-y-2.5 pl-6 text-[1.075rem] leading-[1.7] text-ink/80 marker:font-semibold marker:text-pink md:text-lg">{children}</ol>,
  blockquote: ({ children }) => (
    <blockquote className="my-12 border-l-2 border-pink pl-6 md:-ml-8 md:pl-8 [&_p]:mt-0 [&_p]:font-serif [&_p]:text-[1.9rem] [&_p]:italic [&_p]:leading-[1.2] [&_p]:text-ink md:[&_p]:text-[2.3rem]">
      {children}
    </blockquote>
  ),
  a: ({ href, children }) => {
    const cls = "font-medium text-ink underline decoration-pink decoration-2 underline-offset-4 transition-colors hover:text-pink";
    return href?.startsWith("http") ? (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
      </a>
    ) : (
      <Link href={href ?? "#"} className={cls}>
        {children}
      </Link>
    );
  },
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  hr: () => <Flower className="mx-auto my-14 size-5 text-pink" />,
  // ![alt](/blog/pic.jpg#wide "Caption")  — sizes: #wide, #small; the quoted title becomes the caption
  img: ({ src, alt, title }) => {
    const [url, size = ""] = String(src ?? "").split("#");
    const box = size === "wide" ? "lg:-mr-24 xl:-mr-56" : size === "small" ? "mx-auto max-w-sm" : "";
    return (
      <figure className={`my-10 [[data-block=gallery]_&]:my-0 ${box}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={alt ?? ""} loading="lazy" className="w-full rounded-[1.25rem] bg-ink/5 [[data-block=gallery]_&]:aspect-[4/5] [[data-block=gallery]_&]:object-cover" />
        {title && <figcaption className="mt-3 text-sm leading-snug text-ink/50">{title}</figcaption>}
      </figure>
    );
  },
  div: ({ node, children }) => {
    const props = (node?.properties ?? {}) as Record<string, string | undefined>;
    const kind = props.dataBlock;
    const callout = { tip: ["border-pink", "Tip"], note: ["border-ink/20", "Note"], warning: ["border-[#d9a400]", "Worth knowing"] }[kind as "tip"];
    if (callout) {
      const labelled = (node?.children?.find((c) => c.type === "element") as { properties?: Record<string, unknown> } | undefined)?.properties?.dataLabel !== undefined;
      return (
        <aside data-block={kind} className={`my-10 border-l-2 bg-[#f7f4f1] py-5 pl-6 pr-6 md:pl-7 ${callout[0]} [&_p]:mt-2 [&_p]:text-base [&_p]:md:text-[1.05rem] [&>p:first-child]:mt-0`}>
          {!labelled && <p className="font-semibold text-ink">{callout[1]}</p>}
          {children}
        </aside>
      );
    }
    if (kind === "gallery") return <div data-block="gallery" className="my-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:-mr-24 xl:-mr-56">{children}</div>;
    if (kind === "cta")
      return (
        <aside data-block="cta" className="my-14 border-y border-ink/10 py-8 [&>[data-label]]:font-serif [&>[data-label]]:text-[1.7rem] [&>[data-label]]:font-normal [&>[data-label]]:leading-tight [&_p]:mt-2">
          {children}
          <Link href="/contact" className="mt-4 inline-block font-medium text-ink underline decoration-pink decoration-2 underline-offset-4 transition-colors hover:text-pink">
            Get in touch
          </Link>
        </aside>
      );
    if (kind === "youtube" && props.dataId)
      return (
        <div className="my-10 aspect-video overflow-hidden rounded-[1.25rem] bg-ink lg:-mr-24 xl:-mr-56">
          <iframe src={`https://www.youtube-nocookie.com/embed/${props.dataId}`} title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="size-full" />
        </div>
      );
    if (kind === "video" && props.dataSrc) return <video src={props.dataSrc} controls playsInline preload="metadata" className="my-10 w-full rounded-[1.25rem] bg-ink" />;
    return <div className="my-6">{children}</div>;
  },
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto rounded-[1.25rem] bg-[#f7f4f1] p-2 md:p-4">
      <table className="w-full min-w-[30rem] text-left text-[0.95rem] [&_td]:border-t [&_td]:border-ink/10 [&_td]:px-3 [&_td]:py-3 [&_td]:align-top [&_td]:text-ink/80 [&_th]:px-3 [&_th]:pb-3 [&_th]:pt-2 [&_th]:text-[11px] [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wider [&_th]:text-ink/50">
        {children}
      </table>
    </div>
  ),
};

// params are awaited inside <Suspense> (Cache Components + partial prefetching)
export default function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-char" />}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const others = getPosts().filter((x) => x.slug !== p.slug);
  const related = [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 3).map(meta);

  // structured data so search engines understand the article, its FAQs and where it sits
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      image: abs(p.image),
      datePublished: p.date,
      dateModified: p.updated ?? p.date,
      author: { "@id": person["@id"], "@type": "Person", name: site.fullName, url: abs("/") },
      publisher: { "@id": person["@id"] },
      isPartOf: { "@id": abs("/blog#blog") },
      articleSection: p.category,
      keywords: p.tags.join(", "),
      wordCount: p.body.split(/\s+/).filter(Boolean).length,
      inLanguage: "en-GB",
      mainEntityOfPage: abs(`/blog/${p.slug}`),
    },
    p.faq.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }
      : null,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: abs("/blog") },
        { "@type": "ListItem", position: 3, name: p.title, item: abs(`/blog/${p.slug}`) },
      ],
    },
  ].filter((n): n is NonNullable<typeof n> => n !== null);

  return (
    <main id="main">
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLd.map(({ "@context": _c, ...n }) => n) }).replace(/</g, "\\u003c") }} />

      <header className="bg-char pb-[24vw] pt-32 text-white md:pb-[13vw] md:pt-40">
        <div className="mx-auto max-w-[84rem] px-5 md:px-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/45">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden>/</span>
            <Link href="/blog" className="transition-colors hover:text-white">
              Blog
            </Link>
            <span aria-hidden>/</span>
            <span className="text-pink">{p.category}</span>
          </nav>
          <h1 className="mt-8 max-w-5xl font-serif text-[2.6rem] leading-[1.02] md:text-[4.6rem]">{p.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65 md:text-xl">{p.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/55">
            <span className="flex items-center gap-3">
              <span className="relative size-10 overflow-hidden rounded-full bg-pink">
                <Image src={site.heroImage} alt={""} fill sizes="80px" className="origin-[50%_52%] scale-[2.2] object-cover object-center" />
              </span>
              <span>
                By <span className="text-white">{site.fullName}</span>
              </span>
            </span>
            <span>
              <time dateTime={p.date}>{fmtDate(p.date)}</time>
              {p.updated && (
                <>
                  {" · Updated "}
                  <time dateTime={p.updated}>{fmtDate(p.updated)}</time>
                </>
              )}
            </span>
            <span>{p.read} min read</span>
          </div>
        </div>
      </header>

      <article className="flow-root bg-white pb-24 text-ink md:pb-32">
        <div className="mx-auto max-w-[84rem] px-5 md:px-10">
          <div className="relative -mt-[18vw] aspect-[16/10] overflow-hidden rounded-[1.75rem] shadow-[0_24px_48px_-32px_rgba(0,0,0,0.45)] md:-mt-[9vw] md:aspect-[16/7]">
            <Image src={p.image} alt={p.imageAlt} fill priority sizes="(min-width: 1344px) 1264px, 92vw" className="object-cover" style={{ objectPosition: p.imagePosition }} />
          </div>
          {p.imageCaption && <p className="mt-3 text-right text-sm text-ink/45">{p.imageCaption}</p>}

          <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[15rem_minmax(0,44rem)_1fr]">
            {/* sidebar: contents + share (desktop) */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-10">
                <Toc items={p.toc} />
                <Share title={p.title} />
              </div>
            </aside>

            <div>
              {p.takeaways.length > 0 && (
                <section aria-label="In short" className="border-y border-ink/10 py-7">
                  <p className="font-serif text-[1.6rem] italic leading-none">In short</p>
                  <ul className="mt-4 space-y-2.5 leading-relaxed text-ink/75 [&>li]:relative [&>li]:pl-5 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-pink [&>li]:before:content-['–']">
                    {p.takeaways.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="mt-12 [&>p:first-child]:mt-0 [&>p:first-child]:text-xl [&>p:first-child]:leading-relaxed [&>p:first-child]:text-ink md:[&>p:first-child]:text-[1.4rem]">
                <ReactMarkdown remarkPlugins={[remarkGfm, remarkDirective, remarkBlocks]} components={md}>
                  {p.body}
                </ReactMarkdown>
              </div>

              {p.faq.length > 0 && (
                <section aria-labelledby="faq" className="mt-20">
                  <h2 id="faq" className="scroll-mt-28 font-serif text-[2rem] leading-[1.1] md:text-[2.5rem]">
                    Frequently asked questions
                  </h2>
                  <div className="mt-6">
                    {p.faq.map((f) => (
                      <details key={f.q} className="group border-b border-ink/10 py-5 [&_summary::-webkit-details-marker]:hidden">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold leading-snug md:text-xl">
                          {f.q}
                          <span aria-hidden className="text-2xl font-normal leading-none text-ink/35 transition-transform duration-300 group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <p className="mt-3 leading-relaxed text-ink/70 md:text-lg">{f.a}</p>
                      </details>
                    ))}
                  </div>
                </section>
              )}

              {p.tags.length > 0 && <p className="mt-12 text-sm text-ink/50">Filed under {p.tags.join(", ")}</p>}

              <div className="mt-8 lg:hidden">
                <Share title={p.title} />
              </div>

              {/* sign-off */}
              <div className="mt-14 flex items-start gap-5 border-t border-ink/10 pt-8">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-pink">
                  <Image src={site.heroImage} alt={site.fullName} fill sizes="128px" className="origin-[50%_52%] scale-[2.2] object-cover object-center" />
                </span>
                <div>
                  <p className="font-cond text-2xl uppercase leading-none">{site.fullName}</p>
                  <p className="mt-2 max-w-md leading-relaxed text-ink/65">I run social media, ads, SEO and automation for small businesses, and write these so you can do some of it yourself.</p>
                  <Link href="/contact" className="mt-3 inline-block font-medium text-ink underline decoration-pink decoration-2 underline-offset-4 transition-colors hover:text-pink">
                    Work with me
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-[#f7f4f1] py-20 text-ink md:py-24">
        <div className="mx-auto max-w-[84rem] px-5 md:px-10">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-serif text-4xl md:text-5xl">Keep reading</h2>
            <Link href="/blog" className="mb-1 shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-ink/55 transition-colors hover:text-ink">
              All posts →
            </Link>
          </div>
          <div className="mt-8">
            {related.map((r) => (
              <PostRow key={r.slug} p={r} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
