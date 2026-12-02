// Plain-text summaries for AI assistants (https://llmstxt.org), built from the same content as the site.
import { site } from "@/content";
import { getPosts } from "@/lib/posts";
import { abs, description } from "@/lib/seo";

export function llms(full: boolean) {
  const posts = getPosts();
  const lines = [
    `# ${site.fullName}`,
    "",
    `> ${description}`,
    "",
    `${site.fullName} is a digital marketer, content and AI specialist based in London, working with businesses of every size and field (food and hospitality, retail and e-commerce, beauty and wellness, health and clinics, startups, local services, personal brands and agencies), in person in London and remotely anywhere. ${site.availability}.`,
    "",
    "## What she does",
    "",
    ...site.capabilities.map((c) => `- **${c.name}**: ${c.items.join("; ")}.`),
    "",
    "## Tools",
    "",
    site.tools.flat().join(", "),
    "",
    "## Selected work",
    "",
    ...site.work.map((w) => `- ${w.title} (${w.client}, ${w.category}): ${w.what}${w.result ? ` Result: ${w.result}.` : ""}`),
    "",
    "## Pages",
    "",
    `- [Home](${abs("/")}): who she is, skills, services, work, case studies and testimonials`,
    `- [Blog](${abs("/blog")}): plain-English marketing guides for small businesses`,
    `- [Contact](${abs("/contact")}): enquiry form, email ${site.email}, and FAQs`,
    "",
    "## Blog",
    "",
    ...posts.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}`)}): ${p.excerpt}`),
    "",
    "## Contact",
    "",
    `- Email: ${site.email}`,
    `- Contact page: ${abs("/contact")}`,
    "",
  ];
  if (full)
    for (const p of posts)
      lines.push("---", "", `# ${p.title}`, "", `Source: ${abs(`/blog/${p.slug}`)} · ${p.category} · ${p.date}`, "", p.excerpt, "", p.body.trim(), "", ...(p.faq.length ? ["## FAQ", "", ...p.faq.flatMap((f) => [`**${f.q}**`, f.a, ""])] : []));
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
