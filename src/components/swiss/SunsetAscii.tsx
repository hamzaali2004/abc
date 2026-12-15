import { useEffect, useRef } from "react";

/**
 * "Sunset" dot matrix in three inks only: burnt orange #FF5500, white, #050505.
 * Split into parallax layers that share one scene: "sky" (stars, drifting cloud bands, the sun),
 * "far" (distant skyline), "near" (foreground towers + water with the sun's reflection).
 * Each layer samples its part of the scene at one pixel per cell and prints a dot per cell sized by
 * luminance (contrast 115): a pulse breathes out from the sun, stars twinkle, clouds drift across the
 * disc, windows flicker, the horizon shimmers and the water glitters. Foreground layers paint their
 * silhouettes solid #050505 so they hide whatever moves behind them.
 */
export type SunsetLayer = "sky" | "far" | "near";

const ORANGE = "#ff5700";
const WHITE = "#ffffff";
const BLACK = "#050505";
const HORIZON = 0.7;
const SUN = { x: 0.5, y: 0.52, r: 0.14 };

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

type Tower = { x0: number; x1: number; top: number; seed: number };
const tower = (spec: Array<[number, number, number]>, base: number, step: number): Tower[] =>
  spec.map(([x0, x1, top], i) => ({ x0, x1, top, seed: base + i * step }));
const FAR = tower(
  [
    [0.02, 0.07, 0.6],
    [0.07, 0.1, 0.55],
    [0.24, 0.29, 0.62],
    [0.29, 0.33, 0.57],
    [0.6, 0.64, 0.59],
    [0.64, 0.69, 0.53],
    [0.84, 0.88, 0.58],
    [0.88, 0.93, 0.62],
  ],
  40,
  9.1,
);
const NEAR = tower(
  [
    [0.0, 0.06, 0.34],
    [0.06, 0.13, 0.5],
    [0.13, 0.17, 0.42],
    [0.17, 0.22, 0.58],
    [0.74, 0.78, 0.52],
    [0.78, 0.84, 0.38],
    [0.84, 0.88, 0.47],
    [0.88, 0.94, 0.3],
    [0.94, 1.0, 0.44],
  ],
  0,
  13.7,
);

function towerAt(list: Tower[], u: number, v: number) {
  for (const b of list) if (u >= b.x0 && u < b.x1 && v >= b.top && v < HORIZON) return b;
  return null;
}

/** Returns luminance, or -1 for "nothing here" (transparent) on foreground layers. */
function sample(
  layer: SunsetLayer,
  u: number,
  v: number,
  t: number,
  aspect: number,
  lean: number,
  i: number,
  j: number,
): number {
  const sx = SUN.x + lean * 0.05;
  const sr = Math.min(SUN.r, 0.17 * aspect);
  if (layer === "sky") {
    if (v >= HORIZON + 0.02) return 0.02;
    const dx = (u - sx) * aspect,
      dy = v - SUN.y;
    const d = Math.sqrt(dx * dx + dy * dy);
    const band = smooth(0.1, HORIZON, v);
    let l = 0.05 + 0.62 * band * band + 0.14 * Math.exp(-((d / (sr * 2.4)) ** 2));
    // stars: fine twinkles, high in the sky and clear of the headline (returned as 2 = "star")
    if (v < 0.3 && (u < 0.18 || u > 0.82 || v < 0.1)) {
      const h = hash(i * 31.7 + j * 57.3);
      if (h > 0.992 && Math.sin(t * (1.2 + h * 3) + h * 90) > -0.2) return 2;
    }
    if (d < sr) {
      const k = (v - (SUN.y - sr)) / (2 * sr);
      const cut = Math.sin(k * 26 - t * 0.6) > 1.3 - k * 2.2;
      l = cut && k > 0.42 ? 0.05 : 1;
    }
    // heat shimmer just above the horizon
    if (v > HORIZON - 0.05) l *= 0.85 + 0.15 * Math.sin(u * 60 + t * 3 + v * 40);
    return l;
  }
  const list = layer === "far" ? FAR : NEAR;
  const b = towerAt(list, u, v);
  if (b) {
    const wx = Math.floor((u - b.x0) * 150),
      wy = Math.floor((v - b.top) * 80);
    if (wx % 2 === 1 && wy % 2 === 1) {
      const h = hash(b.seed + wx * 7.1 + wy * 3.3);
      const lit = h > (layer === "far" ? 0.86 : 0.8) && Math.sin(t * (0.5 + h * 2) + h * 40) > -0.5;
      if (lit) return h > 0.95 ? 0.95 : 0.5;
    }
    return 0.01;
  }
  if (layer === "near" && v >= HORIZON) {
    const depth = (v - HORIZON) / (1 - HORIZON);
    const col = Math.exp(-((((u - sx) * aspect) / (sr * (1.1 + depth * 1.8))) ** 2));
    const streak = 0.5 + 0.5 * Math.sin(v * 140 - t * 2.2 + Math.sin(u * 30 + t) * 1.5);
    let l = 0.03 + 0.1 * (1 - depth) + col * (0.3 + 0.7 * streak) * (1 - depth * 0.5);
    // glints: single bright dots sparkling across the reflection
    const g = hash(i * 13.1 + j * 7.7 + Math.floor(t * 4) * 3.3);
    if (col > 0.25 && g > 0.985) l = 1;
    const ru = u + Math.sin(v * 90 + t * 1.4) * 0.004;
    const rv = HORIZON - (v - HORIZON) * 1.6;
    if (towerAt(NEAR, ru, rv)) l *= 0.3;
    return l;
  }
  return -1;
}

export function SunsetAscii({ layer = "sky" }: { layer?: SunsetLayer }) {
  const cvRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = cvRef.current;
    const box = cv?.parentElement;
    const ctx = cv?.getContext("2d");
    if (!cv || !box || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glow = document.createElement("canvas");
    const gctx = glow.getContext("2d");
    if (!gctx) return;
    let W = 1,
      H = 1,
      cols = 1,
      rows = 1,
      cell = 10;
    let lean = 0,
      leanTarget = 0,
      raf = 0,
      last = 0,
      onScreen = false;
    const t0 = performance.now();

    const resize = () => {
      const r = box.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = Math.max(1, Math.round(r.width));
      H = Math.max(1, Math.round(r.height));
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = W < 640 ? 8 : 10;
      cols = Math.ceil(W / cell);
      rows = Math.ceil(H / cell);
      glow.width = Math.ceil(W / 3);
      glow.height = Math.ceil(H / 3);
      draw();
    };

    const draw = () => {
      const t = reduced ? 3 : (performance.now() - t0) / 1000;
      lean += (leanTarget - lean) * 0.08;
      const aspect = W / H;
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);
      if (layer === "sky") {
        ctx.fillStyle = BLACK;
        ctx.fillRect(0, 0, W, H);
      }
      const solid = new Path2D();
      const paths = { o: new Path2D(), w: new Path2D(), d: new Path2D() };
      const rMax = cell * 0.52;
      const sx = SUN.x + lean * 0.05;
      for (let j = 0; j < rows; j++) {
        const v = (j + 0.5) / rows;
        for (let i = 0; i < cols; i++) {
          const u = (i + 0.5) / cols;
          let l = sample(layer, u, v, t, aspect, lean, i, j);
          if (l < 0) continue;
          if (l > 1.5) {
            const sx0 = i * cell + cell / 2,
              sy0 = j * cell + cell / 2;
            paths.w.moveTo(sx0 + 1.3, sy0);
            paths.w.arc(sx0, sy0, 1.3, 0, Math.PI * 2);
            continue;
          }
          if (layer !== "sky") solid.rect(i * cell, j * cell, cell + 0.5, cell + 0.5);
          l = clamp((l - 0.5) * 1.15 + 0.5);
          const dist = Math.hypot((u - sx) * aspect, v - SUN.y);
          l *= 1 + 0.18 * Math.sin(t * 2.1 - dist * 9);
          const r = rMax * Math.sqrt(clamp(l));
          if (r < 0.55) continue;
          const x = i * cell + cell / 2,
            y = j * cell + cell / 2;
          const p = l > 0.84 ? paths.w : l > 0.2 ? paths.o : paths.d;
          p.moveTo(x + r, y);
          p.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      if (layer !== "sky") {
        ctx.fillStyle = BLACK;
        ctx.fill(solid);
      }
      ctx.fillStyle = ORANGE;
      ctx.globalAlpha = 0.45;
      ctx.fill(paths.d);
      ctx.globalAlpha = 1;
      ctx.fill(paths.o);
      ctx.fillStyle = WHITE;
      ctx.fill(paths.w);
      // bloom: a soft low-res copy of the lit dots added back
      gctx.clearRect(0, 0, glow.width, glow.height);
      gctx.filter = "blur(6px)";
      gctx.drawImage(cv, 0, 0, glow.width, glow.height);
      gctx.filter = "none";
      ctx.globalCompositeOperation = layer === "sky" ? "lighter" : "source-atop";
      ctx.globalAlpha = 0.45;
      ctx.drawImage(glow, 0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };

    const loop = (ts: number) => {
      raf = 0;
      if (!onScreen || document.hidden) return;
      if (ts - last > 33) {
        last = ts;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!reduced && !raf && onScreen) raf = requestAnimationFrame(loop);
    };
    const host = box.closest(".parallax__visuals") ?? box;
    const onMove = (e: Event) => {
      const pe = e as PointerEvent;
      const r = host.getBoundingClientRect();
      leanTarget = clamp(((pe.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    };
    const onLeave = () => (leanTarget = 0);
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      onScreen = !!e?.isIntersecting;
      wake();
    });
    io.observe(box);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", wake);
    resize();
    return () => {
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", wake);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [layer]);

  return <canvas ref={cvRef} className="sw-sunset-canvas" aria-hidden="true" />;
}
