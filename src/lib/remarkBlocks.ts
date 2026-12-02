// Turns Markdown directives into tagged elements the post page knows how to style:
//   :::tip / :::note / :::warning   → callout box
//   :::gallery                     → image grid
//   :::cta                         → "work with me" box
//   ::youtube{id="…"}              → YouTube embed
//   ::video{src="/x.mp4"}          → native video
// Anything unknown is left as a plain block so a typo never breaks the page.
import { visit } from "unist-util-visit";
import type { Root } from "mdast";

const blocks = new Set(["tip", "note", "warning", "gallery", "cta", "youtube", "video"]);

export default function remarkBlocks() {
  return (tree: Root) => {
    visit(tree, (node) => {
      if (node.type !== "containerDirective" && node.type !== "leafDirective" && node.type !== "textDirective") return;
      const d = node as typeof node & { name: string; attributes?: Record<string, string | null | undefined> };
      // inline ":word" in normal prose isn't a directive we use: put the text back exactly
      if ((d.type as string) === "textDirective") {
        Object.assign(d, { type: "text", value: `:${d.name}`, children: undefined, data: undefined });
        return;
      }
      const data = (d.data ??= {});
      const known = blocks.has(d.name);
      data.hName = "div";
      // hast property names are camelCase: dataBlock → data-block in the HTML
      data.hProperties = { dataBlock: known ? d.name : "plain", ...Object.fromEntries(Object.entries(d.attributes ?? {}).map(([k, v]) => [`data${k[0].toUpperCase()}${k.slice(1)}`, v ?? ""])) };
      // `:::tip[Quick win]` → the bracketed label becomes the box's heading
      const first = (d as { children?: { type: string; data?: Record<string, unknown> }[] }).children?.[0];
      if (first?.type === "paragraph" && first.data?.directiveLabel) first.data = { ...first.data, hProperties: { dataLabel: "" } };
    });
  };
}
