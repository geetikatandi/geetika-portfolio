"use client";
import { useEffect, useRef } from "react";

/**
 * Big word drawn as ink dots (2D canvas). Dots rise into place on load. Near the pointer they
 * ripple and swirl a little, like disturbed ink dust, then settle: the word always stays
 * readable, no holes.
 *
 * Perf: typed arrays, capped density, and the loop only runs while something is moving.
 * Idle (even with the pointer resting on the word) it draws nothing.
 * `fontClass` sets the font on a hidden probe element that the canvas copies.
 */
export default function ParticleText({
  text,
  fontClass,
  className = "",
  color = "#ffffff",
}: {
  text: string;
  fontClass: string;
  className?: string;
  color?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const R_CSS = 70;

    let n = 0;
    let hx = new Float32Array(0), hy = hx, x = hx, y = hx, vx = hx, vy = hx, sz = hx, sd = hx;
    let raf = 0;
    let running = false;
    let dpr = 1;
    let rect = el.getBoundingClientRect();
    const m = { x: -1e6, y: -1e6, px: -1e6, py: -1e6, active: false, lastMove: 0 };

    let built = false;
    const build = (assemble: boolean) => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      const w = el.clientWidth;
      const h = el.clientHeight;
      // not laid out yet (0px box): nothing to sample; the ResizeObserver retries once it has a size
      if (w < 1 || h < 1) return;
      built = true;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;

      const cs = getComputedStyle(probe.current!);
      const off = document.createElement("canvas");
      off.width = c.width;
      off.height = c.height;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      const font = (s: number) => `${cs.fontStyle} ${cs.fontWeight} ${s}px ${cs.fontFamily}`;
      // canvas doesn't inherit width/tracking from CSS: map them across
      const oc = o as CanvasRenderingContext2D & { fontStretch?: string; letterSpacing?: string };
      const stretch = parseFloat(cs.fontStretch) || 100;
      const setFont = (z: number) => {
        o.font = font(z);
        if ("fontStretch" in oc) oc.fontStretch = stretch < 80 ? "condensed" : stretch < 95 ? "semi-condensed" : "normal";
        if ("letterSpacing" in oc) oc.letterSpacing = `${(parseFloat(cs.letterSpacing) / parseFloat(cs.fontSize) || 0) * z}px`;
      };
      let size = c.height * 1.18;
      setFont(size);
      const tw = o.measureText(text).width;
      if (tw > off.width * 0.98) size *= (off.width * 0.98) / tw;
      setFont(size);
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillStyle = "#fff";
      o.fillText(text, off.width / 2, off.height / 2 + size * 0.04);

      const data = o.getImageData(0, 0, off.width, off.height).data;
      const W = off.width, H = off.height;
      const A = (px: number, py: number) => (px < 0 || py < 0 || px >= W || py >= H ? 0 : data[((py | 0) * W + (px | 0)) * 4 + 3]);
      const gap = Math.max(2, Math.round((w < 768 ? 2 : 3) * dpr));
      const pts: number[] = [];
      const push = (px: number, py: number, s: number) => pts.push(px, py, s, Math.random());
      for (let py = 0; py < H; py += gap) {
        for (let px = 0; px < W; px += gap) {
          if (A(px, py) < 140) continue;
          // edge = any neighbour outside the glyph
          const e = 1.6 * gap;
          const edge = A(px - e, py) < 140 || A(px + e, py) < 140 || A(px, py - e) < 140 || A(px, py + e) < 140;
          if (!edge) {
            // solid ink, overlapping dots, rare dark specks
            if (Math.random() < 0.018) continue;
            push(px, py, gap * (1.45 + Math.random() * 0.25));
            continue;
          }
          // frayed edge: some dots drop out, the rest are smaller and jittered
          if (Math.random() < 0.28) continue;
          push(px + (Math.random() - 0.5) * gap, py + (Math.random() - 0.5) * gap, gap * (0.7 + Math.random() * 0.6));
          // spray: fine dust blown outward from the edge
          let gx = A(px + e, py) - A(px - e, py), gy = A(px, py + e) - A(px, py - e);
          const gl = Math.hypot(gx, gy) || 1;
          gx = -gx / gl;
          gy = -gy / gl;
          const k = Math.random() < 0.5 ? 1 : 2;
          for (let s = 0; s < k; s++) {
            const d = Math.pow(Math.random(), 1.5) * gap * 4;
            push(px + gx * d + (Math.random() - 0.5) * gap * 1.4, py + gy * d + (Math.random() - 0.5) * gap * 1.4, gap * (0.3 + Math.random() * 0.45));
          }
        }
      }
      n = pts.length / 4;
      hx = new Float32Array(n); hy = new Float32Array(n); x = new Float32Array(n); y = new Float32Array(n);
      vx = new Float32Array(n); vy = new Float32Array(n); sz = new Float32Array(n); sd = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        hx[i] = pts[i * 4]; hy[i] = pts[i * 4 + 1]; sz[i] = pts[i * 4 + 2]; sd[i] = pts[i * 4 + 3];
        if (assemble && !reduce) {
          x[i] = hx[i] + (Math.random() - 0.5) * off.width * 0.15;
          y[i] = off.height * (1.05 + Math.random() * 0.7);
        } else {
          x[i] = hx[i];
          y[i] = hy[i];
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = color;
      for (let i = 0; i < n; i++) ctx.fillRect(x[i], y[i], sz[i], sz[i]);
    };

    const step = (now: number) => {
      const R = R_CSS * dpr, R2 = R * R;
      // pointer velocity adds a gentle drag in the direction of movement
      const mvx = (m.x - m.px) * 0.06, mvy = (m.y - m.py) * 0.06;
      m.px = m.x; m.py = m.y;
      const push = m.active && now - m.lastMove < 140;
      let energy = 0;
      for (let i = 0; i < n; i++) {
        let ax = (hx[i] - x[i]) * 0.07;
        let ay = (hy[i] - y[i]) * 0.07;
        if (push) {
          const dx = x[i] - m.x, dy = y[i] - m.y, d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) * (1 - d / R) * 2.6 * dpr;
            const sw = (sd[i] - 0.5) * 1.6; // per-dot swirl direction
            ax += (dx / d) * f + (-dy / d) * f * sw + mvx * (1 - d / R);
            ay += (dy / d) * f + (dx / d) * f * sw + mvy * (1 - d / R);
          }
        }
        vx[i] = (vx[i] + ax) * 0.78;
        vy[i] = (vy[i] + ay) * 0.78;
        x[i] += vx[i];
        y[i] += vy[i];
        energy += Math.abs(vx[i]) + Math.abs(vy[i]);
      }
      return energy / Math.max(1, n);
    };

    const loop = (now: number) => {
      const e = step(now);
      draw();
      if (e < 0.015 && now - m.lastMove > 140) {
        x.set(hx); y.set(hy);
        draw();
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (reduce) return;
      const lx = e.clientX - rect.left, ly = e.clientY - rect.top;
      const near = lx > -R_CSS && ly > -R_CSS && lx < rect.width + R_CSS && ly < rect.height + R_CSS;
      if (!near) {
        m.active = false;
        return;
      }
      if (!m.active) {
        m.px = lx * dpr;
        m.py = ly * dpr;
      }
      m.x = lx * dpr;
      m.y = ly * dpr;
      m.active = true;
      m.lastMove = performance.now();
      wake();
    };
    const onScroll = () => (rect = el.getBoundingClientRect());

    let started = false;
    const io = new IntersectionObserver(([en]) => {
      rect = el.getBoundingClientRect();
      if (en.isIntersecting && !started) {
        started = true;
        document.fonts.ready.then(() => {
          build(true);
          if (reduce) draw();
          else wake();

        });
      }
    });
    io.observe(el);
    let lastW = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (!started || (built && Math.abs(el.clientWidth - lastW) < 2)) return;
      lastW = el.clientWidth;
      rect = el.getBoundingClientRect();
      build(false);
      draw();
    });
    ro.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [text, color]);

  return (
    <div ref={wrap} className={className}>
      <span ref={probe} aria-hidden className={`pointer-events-none absolute opacity-0 ${fontClass}`}>
        {text}
      </span>
      <canvas ref={canvas} aria-hidden className="block" />
    </div>
  );
}
