import { useEffect, useRef } from "react";
import { mountHalftone } from "./halftone";

/** Live halftone screen: click open grid or trigger a surge event to roll a wave through the dots. */
export function SwissHalftone({
  kind = "hero",
  quiet,
  calm,
  phoneScope,
}: {
  kind?: "hero" | "plume" | "cool" | "pulse" | "drift";
  quiet?: string;
  calm?: string;
  phoneScope?: string;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const h = mountHalftone(cv, { kind, pitch: 9, budget: 14000, quiet, calm, phoneScope });
    const host = cv.parentElement?.closest("section") ?? cv.parentElement;
    const onClick = (e: MouseEvent) => {
      if (
        (e.target as HTMLElement).closest(
          "a,button,input,textarea,select,.sw-gauge,.sw-lead,[data-no-wave]",
        )
      )
        return;
      const r = cv.getBoundingClientRect();
      h.wave(e.clientX - r.left, e.clientY - r.top);
    };
    const onSurge = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: number; y?: number }>).detail;
      const r = cv.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = detail?.x ?? r.width * 0.82;
      const y = detail?.y ?? r.height * 0.62;
      h.wave(x, y);
    };
    host?.addEventListener("click", onClick);
    const onStock = () => h.redraw();
    window.addEventListener("stockchange", onStock);
    window.addEventListener("imperio:hero-wave", onSurge);
    return () => {
      host?.removeEventListener("click", onClick);
      window.removeEventListener("stockchange", onStock);
      window.removeEventListener("imperio:hero-wave", onSurge);
      h.destroy();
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
