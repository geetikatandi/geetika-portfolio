import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

// Open to search engines and AI assistants alike, so people asking ChatGPT, Claude,
// Perplexity or Google about digital marketing help can find (and cite) this site.
const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider", "meta-externalagent"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...aiBots.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: abs("/sitemap.xml"),
    host: abs("/"),
  };
}
