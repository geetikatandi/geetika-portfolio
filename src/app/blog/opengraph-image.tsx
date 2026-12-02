import { getPosts } from "@/lib/posts";
import { C, FlowerMark, badgeUri, displayDomain, ogSize, ogType, render } from "@/lib/og";

export const alt = "Practical marketing, in plain English: guides by Geetika Tandi on social media, ads, SEO, AI and automation";
export const size = ogSize;
export const contentType = ogType;

// blog: the headline, plus the latest guides so the card says what's inside
export default function Image() {
  const latest = getPosts().slice(0, 3);
  return render(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: C.char, padding: "52px 64px" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={badgeUri()} alt="" width={190} height={190} style={{ position: "absolute", right: 56, top: 44 }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <FlowerMark size={26} />
          <div style={{ fontFamily: "Cond", fontSize: 26, letterSpacing: 3, textTransform: "uppercase", color: C.pink }}>The blog</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Serif", fontSize: 104, lineHeight: 1, color: C.white }}>Practical marketing,</div>
          <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 104, lineHeight: 1, color: "rgba(255,255,255,0.7)" }}>in plain English.</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontFamily: "Cond", fontSize: 20, letterSpacing: 3, textTransform: "uppercase", color: C.muted }}>Latest guides</div>
          {latest.map((p) => (
            <div key={p.slug} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <FlowerMark size={14} />
              <div style={{ fontFamily: "Cond", fontSize: 26, textTransform: "uppercase", color: C.white }}>{p.title.length > 64 ? `${p.title.slice(0, p.title.lastIndexOf(" ", 62))}…` : p.title}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", right: 64, bottom: 52, fontFamily: "Cond", fontSize: 22, letterSpacing: 1, textTransform: "uppercase", color: C.muted }}>{`${displayDomain}/blog`}</div>
    </div>,
  );
}
