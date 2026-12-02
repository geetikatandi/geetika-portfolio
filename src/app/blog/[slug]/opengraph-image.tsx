import { getPost, getPosts } from "@/lib/posts";
import { C, FlowerMark, badgeUri, blogImageUri, displayDomain, ogSize, ogType, render } from "@/lib/og";

export const size = ogSize;
export const contentType = ogType;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

// one card per post, with the post's own title as its alt text
export async function generateImageMetadata({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const { slug } = await params;
  const p = getPost(slug);
  return [{ id: "card", alt: p ? `${p.title}, a guide by Geetika Tandi` : "Blog post by Geetika Tandi", size: ogSize, contentType: ogType }];
}

// editorial card: title on a solid panel, the post's photo as a rounded print, the badge stamped on its corner
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  const photo = p?.image.startsWith("/blog/") ? blogImageUri(p.image.slice("/blog/".length)) : null;
  const title = p?.title ?? "Notes and guides";
  const long = title.length > 62;
  return render(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: C.char }}>
      {photo && (
        <div style={{ position: "absolute", top: 44, right: 44, width: 420, height: 542, display: "flex", borderRadius: 28, overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" width={420} height={542} style={{ width: 420, height: 542, objectFit: "cover" }} />
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={badgeUri()} alt="" width={168} height={168} style={{ position: "absolute", right: 380, bottom: 30 }} />

      <div style={{ position: "absolute", top: 52, left: 64, bottom: 52, width: 600, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <FlowerMark size={26} />
          <div style={{ fontFamily: "Cond", fontSize: 26, letterSpacing: 3, textTransform: "uppercase", color: C.pink }}>{p?.category ?? "Blog"}</div>
          <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 26, color: C.muted, marginLeft: 6 }}>{p ? `${p.read} min read` : ""}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontFamily: "Serif", fontSize: long ? 60 : 70, lineHeight: 1.02, color: C.white }}>{title}</div>
          {p && <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 27, lineHeight: 1.25, color: C.muted, width: 520 }}>{p.excerpt.length > 110 ? `${p.excerpt.slice(0, p.excerpt.lastIndexOf(" ", 108))}…` : p.excerpt}</div>}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <div style={{ fontFamily: "Cond", fontSize: 28, letterSpacing: 1, textTransform: "uppercase", color: C.white }}>Geetika Tandi</div>
          <div style={{ fontFamily: "Cond", fontSize: 22, letterSpacing: 1, textTransform: "uppercase", color: C.muted }}>{`${displayDomain}/blog`}</div>
        </div>
      </div>
    </div>,
  );
}
