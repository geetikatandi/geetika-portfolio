"use client";
import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      {reduced ? children : <ReactLenis root options={{ lerp: 0.09, anchors: true }}>{children}</ReactLenis>}
    </MotionConfig>
  );
}
