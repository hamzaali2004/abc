import { useEffect, useRef } from "react";

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const hash = (x: number, y: number) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/**
 * Prints the parent's text as a two-ink halftone: heat ink on the left cooling to the
 * cold ink on the right, and a plume of heat that follows the pointer through the letters.
 * Mount inside the element whose text it reprints (that text should be transparent).
 */
export function HalftoneWordmark({ text }: { text: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const cv = ref.current;
    const host = cv?.parentElement;
    const ctx = cv?.getContext("2d");
    if (!cv || !host || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* Each dot has a home (ox, oy) and a live position (x, y) with velocity. The pointer pushes dots
       inside PUSH_R outward; a damped spring (viscous, no overshoot) returns them home. */
    type Dot = { ox: number; oy: number; x: number; y: number; vx: number; vy: number; a: number };
    const PUSH_R = 130,
      PUSH = 24,
      SPRING = 0.03,
      DAMP = 0.3;
    let w = 1,
      h = 1,
      step = 8,
      dots: Dot[] = [],
      raf = 0;
    let px = -1e4,
      py = -1e4,
      energy = 0,
      inside = false;
    let accent = "#ff4f12",
      ink = "#efefec";

    const build = () => {
      w = host.offsetWidth;
      h = Math.round(host.offsetHeight * 1.5);
      if (!w || !h) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cs = getComputedStyle(host);
      accent = cs.getPropertyValue("--sw-accent").trim() || accent;
      ink = cs.getPropertyValue("--sw-ink").trim() || ink;
      step = Math.max(5, Math.round(w / 210));
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      (o as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = cs.letterSpacing;
      o.textAlign = "center";
      const m = o.measureText(text);
      const y = h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
      o.fillText(text, w / 2, y);
      const px = o.getImageData(0, 0, w, h).data;
      dots = [];
      for (let yy = step / 2; yy < h; yy += step)
        for (let xx = step / 2; xx < w; xx += step) {
          const a = (px[(Math.floor(yy) * w + Math.floor(xx)) * 4 + 3] ?? 0) / 255;
          if (a > 0.05) dots.push({ ox: xx, oy: yy, x: xx, y: yy, vx: 0, vy: 0, a });
        }
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const rMax = step * 0.6;
      const hot: Dot[] = [],
        cold: Dot[] = [];
      for (const d of dots) {
        // the two-ink gradient stays anchored to each dot's home position
        const jitter = (hash(d.ox | 0, d.oy | 0) - 0.5) * 0.45;
        let heat = 1 - smooth(0.04, 0.62, d.ox / w + (1 - d.oy / h) * 0.18 + jitter);
        // core illumination: dots closest to the pointer brighten and sharpen
        const dx = d.x - px,
          dy = (d.y - py) * 1.3;
        const core = Math.exp(-(dx * dx + dy * dy) / (PUSH_R * 0.8 * (PUSH_R * 0.8))) * energy;
        heat = Math.max(heat, core);
        const grow = 1 + 0.22 * core;
        if (heat > 0.42) hot.push({ ...d, a: rMax * Math.sqrt(d.a) * (0.62 + 0.38 * heat) * grow });
        else cold.push({ ...d, a: rMax * Math.sqrt(d.a) * (0.36 + 0.5 * heat) * grow });
      }
      const paint = (arr: Dot[], color: string) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        for (const d of arr) {
          ctx.moveTo(d.x + d.a, d.y);
          ctx.arc(d.x, d.y, d.a, 0, Math.PI * 2);
        }
        ctx.fill();
      };
      paint(cold, ink);
      paint(hot, accent);
    };

    const loop = () => {
      raf = 0;
      energy += ((inside ? 1 : 0) - energy) * 0.08;
      let moving = false;
      for (const d of dots) {
        let tx = d.ox,
          ty = d.oy;
        if (energy > 0.002) {
          const dx = d.ox - px,
            dy = d.oy - py,
            dist = Math.hypot(dx, dy);
          if (dist < PUSH_R && dist > 0.001) {
            const f = 1 - dist / PUSH_R;
            const push = f * f * PUSH * energy;
            tx += (dx / dist) * push;
            ty += (dy / dist) * push;
          }
        }
        // viscous spring: pull toward the target, then damp, so motion is heavy and never snaps
        d.vx = (d.vx + SPRING * (tx - d.x)) * (1 - DAMP);
        d.vy = (d.vy + SPRING * (ty - d.y)) * (1 - DAMP);
        d.x += d.vx;
        d.y += d.vy;
        if (
          Math.abs(d.vx) + Math.abs(d.vy) > 0.01 ||
          Math.abs(tx - d.x) + Math.abs(ty - d.y) > 0.05
        )
          moving = true;
      }
      draw();
      if (inside || energy > 0.01 || moving) {
        raf = requestAnimationFrame(loop);
      } else {
        for (const d of dots) {
          d.x = d.ox;
          d.y = d.oy;
          d.vx = 0;
          d.vy = 0;
        }
        draw();
      }
    };
    const onMove = (e: PointerEvent) => {
      if (reduced) return;
      const r = cv.getBoundingClientRect();
      const sx = w / r.width,
        sy = h / r.height;
      const nx = (e.clientX - r.left) * sx,
        ny = (e.clientY - r.top) * sy;
      const now = nx > -PUSH_R && ny > -PUSH_R && nx < w + PUSH_R && ny < h + PUSH_R;
      if (now) {
        px = nx;
        py = ny;
      }
      if (now !== inside || now) {
        inside = now;
        if (!raf) raf = requestAnimationFrame(loop);
      }
    };
    const onStock = () => build();
    const ro = new ResizeObserver(build);
    ro.observe(host);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("stockchange", onStock);
    void document.fonts?.ready.then(build);
    build();
    return () => {
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("stockchange", onStock);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [text]);
  return <canvas ref={ref} className="swiss-wordmark-canvas" aria-hidden="true" />;
}
