import { getPost, getPosts } from "@/lib/posts";
import { C, Signature, blogImageUri, ogSize, ogType, render } from "@/lib/og";

export const alt = "Blog post by Geetika Tandi";
export const size = ogSize;
export const contentType = ogType;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

// each post: its own photo, darkened on the left, with the title set in the journal's serif
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  // post images live in public/blog; anything else just gets the plain card
  const photo = p?.image.startsWith("/blog/") ? blogImageUri(p.image.slice("/blog/".length)) : null;
  const title = p?.title ?? "Notes and guides";
  return render(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: C.char }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photo && <img src={photo} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />}
      <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(90deg, rgba(31,31,28,0.97) 0%, rgba(31,31,28,0.92) 50%, rgba(31,31,28,0.35) 100%)" }} />
      <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "64px 72px" }}>
        <div style={{ fontFamily: "Cond", fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: C.pink }}>{p?.category ?? "Blog"}</div>
        <div style={{ fontFamily: "Serif", fontSize: title.length > 60 ? 70 : 84, lineHeight: 1.04, color: C.white, width: 860 }}>{title}</div>
        <Signature right={p ? `${p.read} min read` : undefined} />
      </div>
    </div>,
  );
}
