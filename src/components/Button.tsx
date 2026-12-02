"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";

const MotionLink = motion.create(Link);

const tones = {
  pink: "bg-pink text-ink hover:bg-white",
  ink: "bg-ink text-white hover:bg-char",
  light: "bg-white text-ink hover:bg-pink",
  ghost: "border border-current text-current hover:bg-white/10",
} as const;

/**
 * Pill button used everywhere. Micro-interactions:
 * label rolls up to a duplicate on hover, colour shifts, the whole pill drifts toward
 * the cursor (magnetic, max ~6px), and presses in slightly on click.
 */
export default function Button({
  href,
  children,
  tone = "pink",
  size = "md",
  className = "",
  onClick,
}: {
  href: string;
  children: string;
  tone?: keyof typeof tones;
  size?: "sm" | "md";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const A = href.startsWith("/") ? MotionLink : motion.a; // internal pages navigate without a reload
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });
  const t = tones[tone];
  const pad = size === "sm" ? "px-4 py-2.5 text-[11px]" : "px-7 py-4 text-xs";

  return (
    <A
      ref={ref}
      href={href}
      onClick={onClick}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * 12);
        y.set(((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.96 }}
      className={`group relative inline-flex items-center justify-center rounded-full font-semibold uppercase tracking-[0.08em] transition-colors duration-300 ${pad} ${t} ${className}`}
    >
      <span className="relative block overflow-hidden leading-[1.4]">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{children}</span>
        <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
          {children}
        </span>
      </span>
    </A>
  );
}
