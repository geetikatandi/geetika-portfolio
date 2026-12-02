import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// the site's five-petal flower, pink on charcoal
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1f1f1c", borderRadius: 0 }}>
        <svg width="124" height="124" viewBox="0 0 100 100" fill="#e3b5b5">
          {[0, 72, 144, 216, 288].map((a) => {
            const r = ((a - 90) * Math.PI) / 180;
            return <circle key={a} cx={50 + Math.cos(r) * 24} cy={50 + Math.sin(r) * 24} r={19} />;
          })}
          <circle cx="50" cy="50" r="17" fill="#1f1f1c" />
        </svg>
      </div>
    ),
    size,
  );
}
