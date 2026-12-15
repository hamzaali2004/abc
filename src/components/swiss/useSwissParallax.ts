import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Layered scroll parallax for the hero (the 21st.dev / Osmo technique: layers on one
 * ScrollTrigger timeline, each moving a different distance, scrubbed to scroll).
 * Far layers drift down, near layers lift away, so the poster separates into depth as it leaves.
 */
export function useSwissParallax() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const hero = document.querySelector<HTMLElement>(".sw-hero");
    if (!hero) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0 },
      });
      const layers: Array<[string, gsap.TweenVars]> = [
        [".swiss-screen", { yPercent: 22 }],
        [".sw-marks", { yPercent: 10 }],
        [".sw-kicker", { y: -40 }],
        [".sw-h1", { y: -90 }],
        [".sw-lead, .sw-note", { y: -150 }],
        [".sw-gauge", { y: -210 }],
      ];
      layers.forEach(([sel, vars], i) =>
        tl.to(hero.querySelectorAll(sel), { ...vars, ease: "none" }, i ? "<" : 0),
      );
    }, hero);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);
}
