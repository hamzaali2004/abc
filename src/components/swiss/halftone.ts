/* eslint-disable @typescript-eslint/ban-ts-comment -- vanilla canvas port, typed at its React boundary */
// @ts-nocheck
/**
 * Two-ink halftone screen (port of the Löyly landing's canvas renderer).
 * Accent ink = heat on the grid, cold ink = depth on the gaps. Fixed dot budget; idles smoothly,
 * accelerates during triggered waves, pauses off-screen / hidden tabs, adapts pitch on slower GPUs.
 */

const TAU = Math.PI * 2;
const WAVE_LIFE = 1.85;
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
function hash2(x, y) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function noise2(x, y) {
  const xi = Math.floor(x),
    yi = Math.floor(y),
    xf = x - xi,
    yf = y - yi;
  const u = xf * xf * (3 - 2 * xf),
    v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi),
    b = hash2(xi + 1, yi),
    c = hash2(xi, yi + 1),
    d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y) => noise2(x, y) * 0.65 + noise2(x * 2.03 + 17.1, y * 2.03 - 4.7) * 0.35;

function heroField(x, y, w, h, t, waves, out) {
  const wide = w >= h;
  const rx = wide ? w * 0.62 : w * 1.18,
    ry = wide ? h * 0.92 : h * 0.48;
  const n = fbm(x / 200, y / 200 + t * 0.085);
  const dx = (x - w) / rx,
    dy = (y - h * 1.02) / ry;
  let a = 1 - smoothstep(0.18, 1.02, Math.sqrt(dx * dx + dy * dy) + (n - 0.5) * 0.55);
  const n2 = noise2(x / 115 + 40, y / 115 - t * 0.05);
  const cx = (x - w) / (wide ? w * 0.28 : w * 0.62),
    cy = (y - h) / (wide ? h * 0.44 : h * 0.2);
  const core = 1 - smoothstep(0.35, 1.05, Math.sqrt(cx * cx + cy * cy) + (n2 - 0.5) * 0.5);
  const p0x = wide ? w * 0.36 : -w * 0.1,
    p0y = h * 1.06,
    p1x = w * 1.02,
    p1y = wide ? h * 0.58 : h * 0.72;
  const vx = p1x - p0x,
    vy = p1y - p0y,
    len2 = vx * vx + vy * vy;
  const s = clamp(((x - p0x) * vx + (y - p0y) * vy) / len2, 0, 1);
  const qx = p0x + vx * s - x,
    qy = p0y + vy * s - y;
  const thick = Math.min(w, h) * (wide ? 0.1 : 0.09);
  const band =
    (1 - smoothstep(0.25, 1, Math.sqrt(qx * qx + qy * qy) / thick + (n2 - 0.5) * 0.7)) *
    smoothstep(0, 0.45, s);
  let k = Math.max(core, band * 0.78);
  if (wide && x < clamp(w * 0.034, 16, 48) - 14)
    a = Math.max(a, 0.16 + 0.05 * hash2(Math.round(x), Math.round(y)));
  let wsum = 0;
  for (const wv of waves) {
    const age = t - wv.t;
    if (age < 0 || age > WAVE_LIFE) continue;
    const p = age / WAVE_LIFE;
    const R = (1 - (1 - p) * (1 - p) * (1 - p)) * Math.hypot(w, h) * 0.64;
    const ddx = x - wv.x,
      ddy = (y - (wv.y - p * h * 0.34)) * 0.65;
    const d = Math.sqrt(ddx * ddx + ddy * ddy);
    const ring = (d - R) / (82 + 130 * p);
    const fade = 1 - p;
    const up = d > 1 ? clamp(0.32 + 0.68 * (-ddy / d), 0.12, 1) : 1;
    wsum += Math.exp(-ring * ring) * fade * up * (0.55 + 0.42 * n);
    k *= 1 - 0.38 * fade * Math.exp(-ring * ring);
  }
  a = clamp(a, 0, 1);
  out.w = Math.min(wsum, 1 - a);
  out.a = a + out.w;
  out.k = clamp(k, 0, 1);
}

function coolField(x, y, w, h, t, waves, out) {
  out.w = 0;
  const u = x / w,
    v = y / h,
    n = fbm(x / 140, y / 140);
  const edge = smoothstep(0.0, 0.85, v + (n - 0.5) * 0.4);
  out.a = (1 - smoothstep(0.1, 0.72, u + (n - 0.5) * 0.35)) * edge;
  out.k = smoothstep(0.3, 0.95, u + (n - 0.5) * 0.35) * edge;
}

function stripField(x, y, w, h, t, waves, out) {
  out.w = 0;
  out.k = 0;
  const n = fbm(x / 60, y / 60 + t * 0.2);
  out.a = clamp((1 - smoothstep(0, 1, x / w + (n - 0.5) * 0.5)) * 0.9, 0, 1);
}

function pulseField(x, y, w, h, t, waves, out) {
  let a = 0,
    k = 0;
  const n = fbm(x / 160, y / 160 + t * 0.2);
  for (const wv of waves) {
    const age = t - wv.t;
    if (age < 0 || age > WAVE_LIFE) continue;
    const p = age / WAVE_LIFE;
    const R = (1 - (1 - p) * (1 - p) * (1 - p)) * Math.hypot(w, h) * 0.75;
    const ddx = x - wv.x,
      ddy = (y - (wv.y - p * h * 0.25)) * 0.7;
    const d = Math.sqrt(ddx * ddx + ddy * ddy);
    const ring = (d - R) / (50 + 90 * p);
    const e = Math.exp(-ring * ring) * (1 - p);
    a += e * (0.65 + 0.5 * n);
    k += e * smoothstep(0.55, 0.9, n) * 0.6;
  }
  out.a = clamp(a, 0, 1);
  out.k = clamp(k, 0, 1);
  out.w = 0;
}

/* plume: right-side rising wave, preserving clean contrast on text columns */
function plumeField(x, y, w, h, t, waves, out) {
  heroField(x, y, w, h, t, waves, out);
  const wide = w >= h;
  const u = x / w;
  const v = y / h;
  const mask = wide ? smoothstep(0.18, 0.48, u) : Math.max(smoothstep(0.45, 0.88, v), smoothstep(0.42, 0.85, u) * 0.45);
  out.a *= mask;
  out.w *= wide ? smoothstep(0.12, 0.44, u) : Math.max(0.4, mask);
}

/* drift: horizontal warm halftone plume for testimonial quote band */
function driftField(x, y, w, h, t, waves, out) {
  const n = fbm(x / 180 - t * 0.06, y / 180 + t * 0.04);
  const u = x / w;
  const v = y / h;
  const dx = (u - 0.88) / 0.55;
  const dy = (v - 0.55) / 0.85;
  const a = clamp(1 - smoothstep(0.1, 1.05, Math.sqrt(dx * dx + dy * dy) + (n - 0.5) * 0.55), 0, 1);
  const coreDx = (u - 0.95) / 0.28;
  const coreDy = (v - 0.6) / 0.45;
  const k = clamp(1 - smoothstep(0.3, 1.0, Math.sqrt(coreDx * coreDx + coreDy * coreDy) + (n - 0.5) * 0.4), 0, 1);
  out.a = a * 0.85;
  out.k = k * 0.72;
  out.w = 0;
}

const FIELDS = {
  plume: plumeField,
  hero: heroField,
  cool: coolField,
  strip: stripField,
  pulse: pulseField,
  drift: driftField,
};

function quietness(x, y, x0, y0, x1, y1) {
  const dx = Math.max(x0 - x, 0, x - x1),
    dy = Math.max(y0 - y, 0, y - y1);
  return 1 - smoothstep(0, 44, Math.sqrt(dx * dx + dy * dy));
}
const reduced =
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function mount(cv, opts = {}) {
  const kind = opts.kind || "hero",
    pitch = opts.pitch || 9,
    budget = opts.budget || 14000;
  const live = (kind === "hero" || kind === "plume" || kind === "pulse" || kind === "drift") && !reduced;
  const box = cv.parentElement,
    c2d = cv.getContext("2d");
  let w = 1,
    h = 1,
    step = pitch,
    slow = 0,
    ema = 0,
    raf = 0,
    last = 0,
    onScreen = true,
    destroyed = false,
    zones = [],
    calmZones = [];
  let inks = { accent: "#ff5700", ink: "#0d0d0d" };
  const waves = [],
    start = performance.now(),
    out = { a: 0, k: 0, w: 0 };
  const now = () => (performance.now() - start) / 1000;
  const field = FIELDS[kind] || heroField;
  const readInks = () => {
    const cs = getComputedStyle(cv);
    inks = {
      accent: cs.getPropertyValue("--accent").trim() || "#ff5700",
      ink: cs.getPropertyValue("--cold").trim() || "#0d0d0d",
    };
  };

  function draw(t) {
    if (destroyed) return;
    const t0 = performance.now();
    c2d.clearRect(0, 0, w, h);
    const cols = Math.ceil(w / step) + 1,
      rows = Math.ceil(h / step) + 1;
    const off = (w - (cols - 1) * step) / 2,
      rMax = step * 0.58,
      inkCells = [];
    c2d.fillStyle = inks.accent;
    c2d.beginPath();
    for (let j = 0; j < rows; j++) {
      const y = j * step;
      for (let i = 0; i < cols; i++) {
        const x = off + i * step;
        field(x, y, w, h, t, waves, out);
        let a = out.a,
          k = out.k;
        if (out.w > 0) {
          for (let z = 0; z < calmZones.length; z += 4) {
            const c = quietness(
              x,
              y,
              calmZones[z],
              calmZones[z + 1],
              calmZones[z + 2],
              calmZones[z + 3],
            );
            if (c > 0) a -= out.w * 0.92 * c;
          }
          a = Math.max(0, a);
        }
        for (let z = 0; z < zones.length; z += 4) {
          const q = quietness(x, y, zones[z], zones[z + 1], zones[z + 2], zones[z + 3]);
          if (q > 0) {
            a *= 1 - q;
            k *= 1 - q;
          }
        }
        const ra = rMax * Math.sqrt(a * (1 - 0.82 * k));
        if (ra >= 0.45) {
          c2d.moveTo(x + ra, y);
          c2d.arc(x, y, ra, 0, TAU);
        }
        const rk = rMax * 0.96 * Math.sqrt(k);
        if (rk >= 0.45) inkCells.push(x + step / 2, y + step / 2, rk);
      }
    }
    c2d.fill();
    c2d.fillStyle = inks.ink;
    c2d.beginPath();
    for (let q = 0; q < inkCells.length; q += 3) {
      c2d.moveTo(inkCells[q] + inkCells[q + 2], inkCells[q + 1]);
      c2d.arc(inkCells[q], inkCells[q + 1], inkCells[q + 2], 0, TAU);
    }
    c2d.fill();
    const ms = performance.now() - t0;
    ema = ema ? ema * 0.8 + ms * 0.2 : ms;
    if (live && ema > 22 && slow < 8) {
      slow++;
      ema = 0;
      step = Math.max(pitch, Math.sqrt((w * h) / budget)) + slow;
    }
  }

  function size() {
    if (destroyed) return;
    const r = box.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width));
    h = Math.max(1, Math.round(r.height));
    const dpr = Math.max(
      0.5,
      Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.2e6 / Math.max(1, w * h))),
    );
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    cv.style.width = w + "px";
    cv.style.height = h + "px";
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    step = Math.max(pitch, Math.sqrt((w * h) / budget)) + slow;
    readInks();
    zones = [];
    calmZones = [];
    const phoneScope =
      opts.phoneScope &&
      typeof matchMedia === "function" &&
      matchMedia("(max-width: 860px)").matches
        ? cv.closest(opts.phoneScope)
        : null;
    const qroot = phoneScope || box;
    if (opts.calm)
      for (const el of qroot.querySelectorAll(opts.calm)) {
        const q = el.getBoundingClientRect();
        if (q.width && q.height)
          calmZones.push(q.left - r.left, q.top - r.top, q.right - r.left, q.bottom - r.top);
      }
    if (opts.quiet)
      for (const el of qroot.querySelectorAll(opts.quiet)) {
        const q = el.getBoundingClientRect();
        if (q.width && q.height)
          zones.push(q.left - r.left, q.top - r.top, q.right - r.left, q.bottom - r.top);
      }
    draw(now());
  }

  function loop(ts) {
    raf = 0;
    if (destroyed || !onScreen || document.hidden) return;
    const t = now();
    const active = waves.some((wv) => t - wv.t < WAVE_LIFE);
    if (kind === "pulse" && !active) {
      draw(t);
      waves.length = 0;
      return;
    }
    const gap = active ? 0 : 1000 / 24;
    if (ts - last >= gap) {
      last = ts;
      draw(t);
    }
    for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i].t > WAVE_LIFE) waves.splice(i, 1);
    raf = requestAnimationFrame(loop);
  }
  const wake = () => {
    if (live && !raf && !destroyed) raf = requestAnimationFrame(loop);
  };
  const ro = new ResizeObserver(() => size());
  ro.observe(box);
  let io = null;
  if (live) {
    io = new IntersectionObserver((e) => {
      onScreen = e[0].isIntersecting;
      if (onScreen) wake();
    });
    io.observe(box);
    document.addEventListener("visibilitychange", wake);
  }
  size();
  wake();
  return {
    wave(x, y) {
      if (reduced || destroyed) return;
      waves.push({ x, y, t: now() });
      if (waves.length > 2) waves.shift();
      wake();
    },
    redraw() {
      readInks();
      size();
    },
    destroy() {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", wake);
    },
  };
}

export const mountHalftone = mount;
