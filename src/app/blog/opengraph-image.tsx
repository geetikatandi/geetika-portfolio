import { C, Signature, ogSize, ogType, render } from "@/lib/og";

export const alt = "Practical marketing, in plain English. Guides by Geetika Tandi";
export const size = ogSize;
export const contentType = ogType;

export default function Image() {
  return render(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: C.char, padding: "68px 76px" }}>
      <div style={{ fontFamily: "Cond", fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: C.pink }}>The blog</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: "Serif", fontSize: 118, lineHeight: 1, color: C.white }}>Practical marketing,</div>
        <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 118, lineHeight: 1, color: "rgba(255,255,255,0.7)" }}>in plain English.</div>
      </div>
      <Signature right="Guides on social media, ads, SEO, AI and automation" />
    </div>,
  );
}
