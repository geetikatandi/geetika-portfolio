// Blog posts live as Markdown files in /content/blog (one file per post, file name = URL slug).
// Read at build time on the server; see content/blog/README.md for the format.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // YYYY-MM-DD
  image: string;
  read: number; // minutes, worked out from the word count
  tags: string[];
};
export type Post = PostMeta & {
  body: string;
  draft: boolean;
  seoTitle: string; // <title> for search results (falls back to title)
  imageAlt: string;
  imageCaption?: string;
  imagePosition: string; // CSS object-position for the header image, e.g. "center 30%"
  updated?: string;
  takeaways: string[];
  faq: { q: string; a: string }[];
  toc: { id: string; text: string }[]; // from the ## headings
};

/** Heading text → URL fragment, shared by the table of contents and the rendered <h2> ids. */
export const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/[’'"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const iso = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : d ? String(d) : undefined);

const dir = path.join(process.cwd(), "content/blog");
const required = ["title", "excerpt", "category", "date", "image"] as const;

function load(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
  // fail the build loudly rather than ship a broken page
  const missing = required.filter((k) => !data[k]);
  if (missing.length) throw new Error(`content/blog/${file}: missing frontmatter ${missing.join(", ")}`);
  const date = iso(data.date)!;
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: String(data.title),
    excerpt: String(data.excerpt),
    category: String(data.category),
    date,
    image: String(data.image),
    read: Number(data.read) || Math.max(1, Math.round(words / 220)),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    body: content,
    draft: Boolean(data.draft),
    seoTitle: String(data.seoTitle || data.title),
    imageAlt: String(data.imageAlt || ""),
    imageCaption: data.imageCaption ? String(data.imageCaption) : undefined,
    imagePosition: String(data.imagePosition || "center"),
    updated: iso(data.updated),
    takeaways: Array.isArray(data.takeaways) ? data.takeaways.map(String) : [],
    faq: Array.isArray(data.faq) ? data.faq.map((f: { q: unknown; a: unknown }) => ({ q: String(f.q), a: String(f.a) })) : [],
    toc: [...content.matchAll(/^##\s+(.+)$/gm)].map((m) => ({ id: slugify(m[1].trim()), text: m[1].trim() })),
  };
}

/** Published posts, newest first. Files starting with "_" or marked `draft: true` are skipped. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "README.md")
    .map(load)
    .filter((p) => !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

// what the client needs for lists (no body)
export const meta = (p: Post): PostMeta => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, category: p.category, date: p.date, image: p.image, read: p.read, tags: p.tags });

export { fmtDate } from "./date";
