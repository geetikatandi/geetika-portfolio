// Shared pieces for the share images (Open Graph / X cards), drawn with next/og at build time.
// Fonts are static cuts of the site's own faces (Archivo condensed bold, Instrument Serif), see /assets/og.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogType = "image/png";

export const C = { char: "#1f1f1c", pink: "#e3b5b5", white: "#ffffff", muted: "rgba(255,255,255,0.62)" };

// Synchronous reads from two fixed folders: keeps the images prerendered at build time
// and stops the bundler tracing the whole project.
const asset = (f: string) => readFileSync(join(process.cwd(), "assets/og", f));
const uri = (buf: Buffer, mime: string) => `data:${mime};base64,${buf.toString("base64")}`;
export const portraitUri = () => uri(asset("portrait.png"), "image/png");
export const footerPortraitUri = () => uri(asset("portrait-footer.png"), "image/png");
export const badgeUri = () => uri(readFileSync(join(process.cwd(), "public", "logo-badge.png")), "image/png");

// The address printed on the cards is always the public one, never localhost.
export const displayDomain = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://geetikatandi.com").replace(/^https?:\/\//, "").replace(/\/$/, "");
export const blogImageUri = (file: string) => uri(readFileSync(join(process.cwd(), "public/blog", file)), file.endsWith(".png") ? "image/png" : "image/jpeg");

export function ogFonts() {
  const [cond, serif, serifItalic] = [asset("ArchivoCond-Bold.ttf"), asset("InstrumentSerif-Regular.ttf"), asset("InstrumentSerif-Italic.ttf")];
  return [
    { name: "Cond", data: cond, weight: 700 as const, style: "normal" as const },
    { name: "Serif", data: serif, weight: 400 as const, style: "normal" as const },
    { name: "Serif", data: serifItalic, weight: 400 as const, style: "italic" as const },
  ];
}

export function FlowerMark({ size = 40, color = C.pink }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill={color}>
      {[0, 72, 144, 216, 288].map((a) => {
        const r = ((a - 90) * Math.PI) / 180;
        return <circle key={a} cx={50 + Math.cos(r) * 24} cy={50 + Math.sin(r) * 24} r={19} />;
      })}
      <circle cx="50" cy="50" r="17" fill={C.char} />
    </svg>
  );
}

/** Small signature row used at the bottom of every card. */
export function Signature({ right }: { right?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <FlowerMark size={34} />
      <div style={{ fontFamily: "Cond", fontSize: 30, letterSpacing: 1, textTransform: "uppercase", color: C.white }}>Geetika Tandi</div>
      {right && <div style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 28, color: C.muted, marginLeft: 10 }}>{right}</div>}
    </div>
  );
}

export function render(node: React.ReactElement) {
  return new ImageResponse(node, { ...ogSize, fonts: ogFonts() });
}
