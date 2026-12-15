"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Parallax header (21st.dev / Osmo). Same structure and timeline as the original:
 * four layers on one scrubbed ScrollTrigger, layer 1 (back) moving most, layer 4 (front) least,
 * with the title on layer 3 so it slides behind the foreground.
 * Changes from the original: the demo images are replaced by `layers`, the content section takes
 * `children`, Lenis smooth scroll is left out (it conflicts with this site's sticky sections), and
 * cleanup kills only this component's own trigger instead of every ScrollTrigger on the page.
 */
export interface ParallaxComponentProps {
  layers: { 1?: React.ReactNode; 2?: React.ReactNode; 4?: React.ReactNode };
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function ParallaxComponent({ layers, title, children, className }: ParallaxComponentProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const triggerElement = parallaxRef.current?.querySelector("[data-parallax-layers]");
    if (!triggerElement || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement,
        start: "0% 0%",
        end: "100% 0%",
        scrub: 0,
      },
    });

    const layerSpec = [
      { layer: "1", yPercent: 70 },
      { layer: "2", yPercent: 55 },
      { layer: "3", yPercent: 40 },
      { layer: "4", yPercent: 10 },
    ];

    layerSpec.forEach((layerObj, idx) => {
      tl.to(
        triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`),
        { yPercent: layerObj.yPercent, ease: "none" },
        idx === 0 ? undefined : "<",
      );
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div className={`parallax ${className ?? ""}`} ref={parallaxRef}>
      <section className="parallax__header">
        <div className="parallax__visuals">
          <div className="parallax__black-line-overflow"></div>
          <div data-parallax-layers className="parallax__layers">
            <div data-parallax-layer="1" className="parallax__layer-img">
              {layers[1]}
            </div>
            <div data-parallax-layer="2" className="parallax__layer-img">
              {layers[2]}
            </div>
            <div data-parallax-layer="3" className="parallax__layer-title">
              {title}
            </div>
            <div data-parallax-layer="4" className="parallax__layer-img">
              {layers[4]}
            </div>
          </div>
          <div className="parallax__fade"></div>
        </div>
      </section>
      <section className="parallax__content">{children}</section>
    </div>
  );
}

export default ParallaxComponent;
