import { useEffect, useRef } from "react";

export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;
    const host: HTMLElement = parent;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(pointer: fine)");
    const css = getComputedStyle(host);
    const primary = css.getPropertyValue("--primary").trim();
    const foreground = css.getPropertyValue("--foreground").trim();
    let width = 0,
      height = 0,
      raf = 0,
      visible = false,
      previous = 0,
      elapsed = 0;
    let targetX = 0,
      targetY = 0,
      x = 0,
      y = 0;
    let lastPaint = 0;
    const reset = () => {
      x = 0;
      y = 0;
      targetX = 0;
      targetY = 0;
      host.style.setProperty("--engine-x", "0px");
      host.style.setProperty("--engine-y", "0px");
      host.style.setProperty("--engine-rx", "0deg");
      host.style.setProperty("--engine-ry", "0deg");
      host.style.setProperty("--blade-glare-x", "0px");
      host.style.setProperty("--blade-glare-y", "0px");
      host.style.setProperty("--blade-layer-x", "0px");
      host.style.setProperty("--blade-layer-y", "0px");
    };
    const sampleTrace = (
      progress: number,
      startX: number,
      startY: number,
      elbowX: number,
      endY: number,
      direction: number,
    ) => {
      const a = Math.abs(startX - elbowX);
      const b = Math.hypot(55, endY - startY);
      const c = 95;
      const distance = (((progress % 1) + 1) % 1) * (a + b + c);
      if (distance < a) {
        return {
          px: startX - direction * distance,
          py: startY,
          atElbow: Math.abs(distance - a) < 18,
        };
      }
      if (distance < a + b) {
        const ratio = (distance - a) / b;
        return {
          px: elbowX - direction * 55 * ratio,
          py: startY + (endY - startY) * ratio,
          atElbow: ratio < 0.25 || ratio > 0.75,
        };
      }
      const rem = distance - a - b;
      return {
        px: elbowX - direction * 55 - direction * rem,
        py: endY,
        atElbow: rem < 16,
      };
    };
    function draw() {
      ctx?.clearRect(0, 0, width, height);
      if (!ctx) return;
      const mobile = width < 768;
      const origin = mobile ? width * 0.5 : width * 0.74;
      const centerY = mobile ? height * 0.68 : height * 0.48;
      ctx.lineWidth = 0.65;
      // Fine architectural coordinate matrix extending subtly across the hero canvas.
      ctx.fillStyle = foreground;
      for (let row = 0; row < 15; row++) {
        for (let col = 0; col < 21; col++) {
          const px = origin + (col - 12) * 44;
          const py = centerY + (row - 7) * 44;
          const radial = Math.max(0, 1 - Math.hypot((col - 11) * 0.8, row - 7) / 11);
          const wave = motion.matches
            ? 1
            : 0.68 + 0.32 * Math.sin(elapsed / 1500 - Math.hypot(col - 11, row - 7) * 0.55);
          ctx.globalAlpha = (col < 7 ? 0.055 : 0.1) * radial * wave;
          ctx.fillRect(px + x * 0.32, py + y * 0.32, 1.1, 1.1);
        }
      }
      // Precision cross-hairs near the blade intake perimeter
      if (!mobile) {
        const anchors: Array<[number, number]> = [
          [origin - 330, centerY - 145],
          [origin - 330, centerY + 145],
          [origin + 260, centerY - 145],
          [origin + 260, centerY + 145],
        ];
        ctx.strokeStyle = primary;
        ctx.lineWidth = 0.75;
        for (const [ax, ay] of anchors) {
          const px = ax + x * 0.18;
          const py = ay + y * 0.18;
          ctx.globalAlpha = 0.24;
          ctx.beginPath();
          ctx.moveTo(px - 5, py);
          ctx.lineTo(px + 5, py);
          ctx.moveTo(px, py - 5);
          ctx.lineTo(px, py + 5);
          ctx.stroke();
        }
      }
      // Sparse orthogonal signal traces lead cleanly into the Engine Blade, with luminous optical packets.
      const lanes = mobile ? 4 : 6;
      for (let i = 0; i < lanes; i++) {
        const direction = i % 2 ? 1 : -1;
        const spread = i - (lanes - 1) / 2;
        const startX = origin + direction * (mobile ? 170 : direction < 0 ? 480 : 340);
        const startY = centerY + spread * (mobile ? 52 : 76);
        const elbowX = origin + direction * (mobile ? 120 : 185);
        const endY = centerY + spread * (mobile ? 18 : 26);
        ctx.strokeStyle = primary;
        ctx.globalAlpha = 0.17;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(elbowX, startY);
        ctx.lineTo(elbowX - direction * 55, endY);
        ctx.lineTo(origin, endY);
        ctx.stroke();

        // Subtle machined registration dot at elbow bend
        ctx.fillStyle = primary;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(elbowX - 1.25, startY - 1.25, 2.5, 2.5);

        if (motion.matches) continue;
        const raw = (elapsed / 3600 + i * 0.17) % 1;
        const progress = raw < 0.7 ? raw : 0.7 + (raw - 0.7) * (1 - (raw - 0.7) * 0.35);
        const head = sampleTrace(progress, startX, startY, elbowX, endY, direction);
        const tail1 = sampleTrace(progress - 0.03, startX, startY, elbowX, endY, direction);
        const tail2 = sampleTrace(progress - 0.065, startX, startY, elbowX, endY, direction);

        // Luminous trailing filament
        ctx.globalAlpha = 0.34;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tail2.px, tail2.py);
        ctx.lineTo(tail1.px, tail1.py);
        ctx.lineTo(head.px, head.py);
        ctx.stroke();

        // Soft halo + crisp pinpoint carrier head
        ctx.globalAlpha = head.atElbow ? 0.42 : 0.26;
        ctx.beginPath();
        ctx.arc(head.px, head.py, head.atElbow ? 6 : 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 0.94;
        ctx.fillRect(head.px - 1.6, head.py - 1.6, 3.2, 3.2);
      }
      ctx.globalAlpha = 1;
    }
    function frame(time: number) {
      raf = 0;
      if (!visible || document.hidden) {
        previous = 0;
        return;
      }
      const dt = previous ? Math.min(time - previous, 64) : 0;
      previous = time;
      if (!motion.matches) {
        elapsed += dt;
        const blend = 1 - Math.exp(-dt / 150);
        x += (targetX - x) * blend;
        y += (targetY - y) * blend;
        const driftX = Math.sin(elapsed / 3100) * 3.4;
        const driftY = Math.sin(elapsed / 2300) * 5.8 + Math.cos(elapsed / 3900) * 1.8;
        const liveX = x + driftX * 0.45;
        const liveY = y + driftY;
        const glareShiftX = liveX * 3.6 + Math.sin(elapsed / 2800) * 32;
        const glareShiftY = liveY * 2.4 + Math.cos(elapsed / 3400) * 16;
        host.style.setProperty("--engine-x", `${liveX.toFixed(2)}px`);
        host.style.setProperty("--engine-y", `${liveY.toFixed(2)}px`);
        host.style.setProperty(
          "--engine-rx",
          `${(-y * 0.34 + Math.cos(elapsed / 2900) * 1.15).toFixed(2)}deg`,
        );
        host.style.setProperty(
          "--engine-ry",
          `${(x * 0.34 + Math.sin(elapsed / 3300) * 1.35).toFixed(2)}deg`,
        );
        host.style.setProperty("--blade-glare-x", `${glareShiftX.toFixed(2)}px`);
        host.style.setProperty("--blade-glare-y", `${glareShiftY.toFixed(2)}px`);
        host.style.setProperty("--blade-layer-x", `${((x + driftX * 0.5) * 0.32).toFixed(2)}px`);
        host.style.setProperty("--blade-layer-y", `${((y + driftY * 0.35) * 0.28).toFixed(2)}px`);
      }
      if (time - lastPaint > 24 || motion.matches) {
        draw();
        lastPaint = time;
      }
      if (!motion.matches) raf = requestAnimationFrame(frame);
    }
    const start = () => {
      if (visible && !document.hidden && !raf) raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      const zoom = parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      const dpr = Math.min((devicePixelRatio || 1) * zoom, 3);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
      start();
    };
    const move = (event: PointerEvent) => {
      if (motion.matches || !pointer.matches || event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.max(-12, Math.min(12, ((event.clientX - rect.left) / rect.width - 0.5) * 24));
      targetY = Math.max(-8, Math.min(8, ((event.clientY - rect.top) / rect.height - 0.5) * 16));
    };
    const leave = () => {
      targetX = 0;
      targetY = 0;
    };
    const visibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
        previous = 0;
      } else start();
    };
    const change = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      previous = 0;
      reset();
      draw();
      start();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) start();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
        previous = 0;
      }
    });
    const sizes = new ResizeObserver(resize);
    resize();
    sizes.observe(host);
    observer.observe(host);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);
    motion.addEventListener("change", change);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      sizes.disconnect();
      reset();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", change);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="hero-signal-field pointer-events-none absolute inset-0 size-full"
    />
  );
}
