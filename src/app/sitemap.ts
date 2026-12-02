import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://geetikatandi.com"; // PLACEHOLDER domain

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/blog`, lastModified: posts[0]?.date, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.7 },
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updated ?? p.date, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
