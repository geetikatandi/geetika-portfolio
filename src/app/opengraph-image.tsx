import { site } from "@/content";
import { baseUrl } from "@/lib/seo";
import { C, FlowerMark, ogSize, ogType, portraitUri, render } from "@/lib/og";

export const alt = "Geetika Tandi, digital marketer, content and AI specialist in London: social media, paid ads, SEO, content, email, websites, AI, automation, data and brand";
export const size = ogSize;
export const contentType = ogType;

// home: the hero's own composition. A huge word, her portrait in front of it,
// what she is on one side and everything she does on the other.
export default function Image() {
  const portrait = portraitUri();
  const services = site.capabilities.map((c) => c.name.replace("Search & SEO", "SEO"));
  return render(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: C.char, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 34, left: 56, right: 56, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <FlowerMark size={30} />
          <div style={{ fontFamily: "Cond", fontSize: 30, letterSpacing: 1, textTransform: "uppercase", color: C.white }}>Geetika Tandi</div>
        </div>
        <div style={{ fontFamily: "Cond", fontSize: 24, letterSpacing: 2, textTransform: "uppercase", color: C.pink }}>London · remote</div>
      </div>

      <div style={{ position: "absolute", top: 96, left: 44, fontFamily: "Serif", fontSize: 40, color: C.white }}>Digital media</div>
      <div style={{ position: "absolute", top: 118, left: 0, width: 1200, display: "flex", justifyContent: "center", fontFamily: "Cond", fontSize: 268, lineHeight: 1, letterSpacing: -4, textTransform: "uppercase", color: C.white }}>
        Content
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={portrait} alt="" width={496} height={620} style={{ position: "absolute", left: 352, bottom: -40 }} />

      {/* everything she does, set as one flowing line like the site's skills block */}
      <div style={{ position: "absolute", left: 56, bottom: 44, width: 296, display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 7, rowGap: 2 }}>
        {services.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ fontFamily: "Cond", fontSize: 22, lineHeight: 1.15, textTransform: "uppercase", color: i % 2 ? C.white : C.pink }}>{s}</div>
            {i < services.length - 1 && <FlowerMark size={10} />}
          </div>
        ))}
      </div>

      <div style={{ position: "absolute", right: 56, bottom: 44, width: 300, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
        <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 30, lineHeight: 1.15, color: C.white, textAlign: "right" }}>Digital marketer, content and AI specialist</div>
        <div style={{ fontFamily: "Cond", fontSize: 22, letterSpacing: 1, textTransform: "uppercase", color: C.muted }}>{baseUrl.replace(/^https?:\/\//, "")}</div>
      </div>
    </div>,
  );
}
