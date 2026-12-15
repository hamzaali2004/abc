import { useEffect } from "react";

const clamp01 = (value: number) => (value <= 0 ? 0 : value >= 1 ? 1 : value);

function canElementScroll(el: Element | null, deltaY: number): boolean {
  let node = el;
  while (node && node !== document.documentElement && node !== document.body) {
    if (node instanceof HTMLElement) {
      const style = getComputedStyle(node);
      const overflowY = style.overflowY;
      if (
        (overflowY === "auto" || overflowY === "scroll") &&
        node.scrollHeight > node.clientHeight
      ) {
        const atTop = node.scrollTop <= 0;
        const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
        if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export function useExperience() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(pointer: fine)");
    const frames = new Set<number>();
    const sections = [...document.querySelectorAll<HTMLElement>("section, .brand-marquee")];
    const visible = new Set<Element>();

    const syncMotion = () =>
      sections.forEach((section) => {
        const active = visible.has(section) && !document.hidden && !motion.matches;
        section.dataset["motion"] = active ? "running" : "paused";
        section.querySelectorAll("svg").forEach((svg) => {
          if (active) svg.unpauseAnimations?.();
          else svg.pauseAnimations?.();
        });
      });

    const motionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      syncMotion();
    });
    sections.forEach((section) => motionObserver.observe(section));
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.setAttribute("data-in", "");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach((c) => {
            const to = Number(c.dataset["count"] ?? 0);
            const t0 = performance.now();
            if (motion.matches) {
              c.textContent = to.toLocaleString();
              return;
            }
            const schedule = () => {
              const id = requestAnimationFrame((t) => {
                frames.delete(id);
                tick(t);
              });
              frames.add(id);
            };
            const tick = (t: number) => {
              const p = Math.min(1, (t - t0) / 1600);
              c.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString();
              if (p < 1) schedule();
            };
            schedule();
          });
          io.unobserve(el);
        }),
      { threshold: 0.01, rootMargin: "220px 0px 220px 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const move = (e: PointerEvent) => {
      if (motion.matches || e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const el = e.target.closest<HTMLElement>(".spot");
      if (!el) return;
      const zoom = parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${(e.clientX - r.left) / zoom}px`);
      el.style.setProperty("--my", `${(e.clientY - r.top) / zoom}px`);
    };

    const quote = document.querySelector<HTMLElement>("[data-quote]");
    const hero = document.querySelector<HTMLElement>(".marble-hero");
    const marquee = document.querySelector<HTMLElement>(".brand-marquee");
    const stages = [...document.querySelectorAll<HTMLElement>("[data-scroll-stage]")];
    const cinemaNodes = [...document.querySelectorAll<HTMLElement>("[data-cinema]")];

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);

    let scrollFrame = 0;
    const updateScrollStages = () => {
      scrollFrame = 0;

      if (quote) {
        const r = quote.getBoundingClientRect();
        if (r.bottom >= 0 && r.top <= innerHeight) {
          const p = clamp01((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.4));
          const ws = quote.querySelectorAll<HTMLElement>(".qword");
          ws.forEach(
            (w, i) => (w.style.opacity = motion.matches || i / ws.length < p ? "1" : "0.15"),
          );
        }
      }

      if (motion.matches) {
        document.documentElement.style.removeProperty("--page-progress");
        hero?.style.removeProperty("--hero-exit");
        marquee?.style.removeProperty("--hero-exit");
        stages.forEach((el) => el.style.removeProperty("--stage-p"));
        cinemaNodes.forEach((el) => {
          el.style.removeProperty("--vp-enter");
          el.style.removeProperty("--vp-center");
        });
        return;
      }

      const maxY = maxScroll();
      const pageProgress = maxY > 0 ? clamp01(scrollY / maxY) : 0;
      document.documentElement.style.setProperty("--page-progress", pageProgress.toFixed(4));

      if (hero) {
        const hr = hero.getBoundingClientRect();
        const exit = clamp01(-hr.top / Math.max(360, hr.height * 0.72));
        hero.style.setProperty("--hero-exit", exit.toFixed(4));
        marquee?.style.setProperty("--hero-exit", exit.toFixed(4));
      }

      for (const stage of stages) {
        const r = stage.getBoundingClientRect();
        if (r.bottom < -120 || r.top > innerHeight + 120) continue;
        const kind = stage.dataset["scrollStage"];
        let p = 1;
        if (kind === "wordmark") {
          p = clamp01((innerHeight - r.top) / Math.max(180, r.height * 0.95));
        } else {
          p = clamp01((innerHeight * 0.92 - r.top) / Math.max(220, innerHeight * 0.54));
        }
        stage.style.setProperty("--stage-p", p.toFixed(4));
      }

      for (const node of cinemaNodes) {
        const r = node.getBoundingClientRect();
        if (r.bottom < -220 || r.top > innerHeight + 220) continue;
        const rawEnter = clamp01((innerHeight * 0.98 - r.top) / Math.max(220, innerHeight * 0.44));
        const smoothEnter = rawEnter * rawEnter * (3 - 2 * rawEnter);
        const midDelta = r.top + r.height * 0.5 - innerHeight * 0.5;
        const center = Math.max(-1, Math.min(1, midDelta / Math.max(1, innerHeight * 0.78)));
        node.style.setProperty("--vp-enter", smoothEnter.toFixed(4));
        node.style.setProperty("--vp-center", center.toFixed(4));
      }
    };

    const scheduleStages = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollStages);
    };

    // Weighted desktop wheel inertia for stepped mice without interfering with trackpads or touch.
    let wheelFrame = 0;
    let wheelActive = false;
    let wheelCurrent = scrollY;
    let wheelTarget = scrollY;
    let wheelLastTime = 0;

    const stopWheel = () => {
      wheelActive = false;
      if (wheelFrame) {
        cancelAnimationFrame(wheelFrame);
        wheelFrame = 0;
      }
      wheelLastTime = 0;
    };

    const stepWheel = (now: number) => {
      wheelFrame = 0;
      if (!wheelActive || motion.matches || document.hidden) {
        stopWheel();
        return;
      }
      const dt = wheelLastTime ? Math.min(0.05, (now - wheelLastTime) / 1000) : 1 / 60;
      wheelLastTime = now;
      const alpha = 1 - Math.exp(-11.5 * dt);
      wheelCurrent += (wheelTarget - wheelCurrent) * alpha;
      const diff = wheelTarget - wheelCurrent;
      if (Math.abs(diff) < 0.6) {
        window.scrollTo(0, wheelTarget);
        stopWheel();
        return;
      }
      window.scrollTo(0, wheelCurrent);
      wheelFrame = requestAnimationFrame(stepWheel);
    };

    const onWheel = (e: WheelEvent) => {
      if (
        motion.matches ||
        !finePointer.matches ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
      ) {
        return;
      }
      // Pass native pixel-level trackpad events untouched; damp stepped mouse-wheel ticks.
      const isSteppedWheel =
        e.deltaMode !== 0 || (Math.abs(e.deltaY) >= 48 && Number.isInteger(e.deltaY));
      if (!isSteppedWheel) return;
      if (canElementScroll(e.target instanceof Element ? e.target : null, e.deltaY)) return;

      e.preventDefault();
      const linePx = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight * 0.85 : 1;
      const delta = e.deltaY * linePx;
      if (!wheelActive) {
        wheelCurrent = scrollY;
        wheelTarget = scrollY;
        wheelActive = true;
      }
      wheelTarget = Math.min(maxScroll(), Math.max(0, wheelTarget + delta));
      if (!wheelFrame) {
        wheelLastTime = performance.now();
        wheelFrame = requestAnimationFrame(stepWheel);
      }
    };

    const onPassiveInterrupt = () => {
      if (wheelActive) stopWheel();
    };

    addEventListener("pointermove", move);
    addEventListener("scroll", scheduleStages, { passive: true });
    addEventListener("resize", scheduleStages);
    motion.addEventListener("change", scheduleStages);
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("pointerdown", onPassiveInterrupt, { passive: true });
    addEventListener("touchstart", onPassiveInterrupt, { passive: true });
    addEventListener("keydown", onPassiveInterrupt, { passive: true });
    scheduleStages();

    return () => {
      io.disconnect();
      motionObserver.disconnect();
      frames.forEach(cancelAnimationFrame);
      cancelAnimationFrame(scrollFrame);
      stopWheel();
      motion.removeEventListener("change", syncMotion);
      motion.removeEventListener("change", scheduleStages);
      document.removeEventListener("visibilitychange", syncMotion);
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scheduleStages);
      removeEventListener("resize", scheduleStages);
      removeEventListener("wheel", onWheel);
      removeEventListener("pointerdown", onPassiveInterrupt);
      removeEventListener("touchstart", onPassiveInterrupt);
      removeEventListener("keydown", onPassiveInterrupt);
    };
  }, []);
}
