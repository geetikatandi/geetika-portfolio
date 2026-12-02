import { useId } from "react";

/** Five-petal flower, the site's mark. */
export function Flower({ className = "", petal = 0.3 }: { className?: string; petal?: number }) {
  const r = 50 * petal;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden fill="currentColor">
      {[0, 72, 144, 216, 288].map((a) => {
        const rad = ((a - 90) * Math.PI) / 180;
        return <circle key={a} cx={50 + Math.cos(rad) * 24} cy={50 + Math.sin(rad) * 24} r={r} />;
      })}
      <circle cx="50" cy="50" r="22" />
    </svg>
  );
}

/** Text running around a circle, slowly rotating, with a flower in the middle. */
export function RingText({ text, className = "", textClass = "", children }: { text: string; className?: string; textClass?: string; children?: React.ReactNode }) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" className="size-full animate-[spin_24s_linear_infinite] motion-reduce:animate-none" aria-hidden>
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className={textClass}>
          <textPath href={`#${id}`} textLength="489" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

/** Thin crosshair lines with a small flower where they meet. */
export function Crosshair({ x, y, className = "", flower = true }: { x: string; y: string; className?: string; flower?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-pink/45 to-transparent" style={{ top: y }} />
      <span className="absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-pink/45 to-transparent" style={{ left: x }} />
      {flower && (
        <span className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
          <Flower className="size-4 text-pink" petal={0.32} />
        </span>
      )}
    </div>
  );
}
