import { site } from "@/content";
import { C, FlowerMark, footerPortraitUri, ogSize, ogType, render } from "@/lib/og";

export const alt = "Let’s talk. Contact Geetika Tandi about social media, ads, SEO, websites, AI and automation";
export const size = ogSize;
export const contentType = ogType;

// contact: the footer's move. A huge line of type with her portrait standing in front of it.
export default function Image() {
  const portrait = footerPortraitUri();
  return render(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: C.char, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 34, left: 56, display: "flex", alignItems: "center", gap: 12 }}>
        <FlowerMark size={30} />
        <div style={{ fontFamily: "Cond", fontSize: 30, letterSpacing: 1, textTransform: "uppercase", color: C.white }}>Geetika Tandi</div>
      </div>
      <div style={{ position: "absolute", top: 120, left: 0, width: 1200, display: "flex", justifyContent: "center", fontFamily: "Cond", fontSize: 290, lineHeight: 1, letterSpacing: -4, textTransform: "uppercase", color: C.pink, whiteSpace: "nowrap" }}>
        Let’s talk
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={portrait} alt="" width={480} height={600} style={{ position: "absolute", left: 330, bottom: -20 }} />
      <div style={{ position: "absolute", left: 56, bottom: 46, width: 330, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 30, lineHeight: 1.15, color: C.white }}>Social media, ads, SEO, websites, AI and automation.</div>
      </div>
      <div style={{ position: "absolute", right: 56, bottom: 46, width: 300, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
        <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 26, color: C.muted }}>Replies within a working day</div>
        <div style={{ fontFamily: "Cond", fontSize: 28, textTransform: "uppercase", color: C.white }}>{site.email}</div>
      </div>
    </div>,
  );
}
