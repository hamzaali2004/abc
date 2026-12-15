import { useEffect, useRef } from "react";
import { mountHalftone } from "./halftone";

/** Live halftone screen for the hero: click anywhere in the hero to roll a wave through the dots. */
export function SwissHalftone({
  kind = "hero",
  quiet,
  calm,
  phoneScope,
}: {
  kind?: "hero" | "plume" | "cool" | "pulse";
  quiet?: string;
  calm?: string;
  phoneScope?: string;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const h = mountHalftone(cv, { kind, pitch: 9, budget: 15000, quiet, calm, phoneScope });
    const host = cv.parentElement?.closest("section") ?? cv.parentElement;
    const onClick = (e: MouseEvent) => {
      // no waves from links, controls, the readout card or the lead copy
      if (
        (e.target as HTMLElement).closest(
          "a,button,input,textarea,select,.sw-gauge,.sw-lead,[data-no-wave]",
        )
      )
        return;
      const r = cv.getBoundingClientRect();
      h.wave(e.clientX - r.left, e.clientY - r.top);
    };
    host?.addEventListener("click", onClick);
    const onStock = () => h.redraw();
    window.addEventListener("stockchange", onStock);
    return () => {
      host?.removeEventListener("click", onClick);
      window.removeEventListener("stockchange", onStock);
    };
  }, [kind, quiet, calm, phoneScope]);
  return (
    <div className="swiss-screen" aria-hidden="true">
      <canvas ref={ref} className="swiss-canvas" />
      <span className="swiss-reg" style={{ left: 24, top: 24 }} />
      <span className="swiss-reg" style={{ right: 24, top: 24 }} />
      <span className="swiss-reg" style={{ left: 24, bottom: 24 }} />
      <span className="swiss-reg" style={{ right: 24, bottom: 24 }} />
    </div>
  );
}
