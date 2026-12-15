import { useEffect } from "react";

/**
 * Marks the nav item for the section in view (data-active on the nav button),
 * so the floating nav always says where you are. Homepage only.
 */
const map: Record<string, string> = {
  services: "Services",
  work: "Work",
  process: "Process",
  engagements: "Engagements",
};

export function SectionSpy() {
  useEffect(() => {
    const buttons = [...document.querySelectorAll<HTMLElement>("header nav button, header nav a")];
    const byLabel = (label: string) =>
      buttons.find((b) => b.textContent?.trim().startsWith(label)) ?? null;
    const set = (id: string | null) => {
      buttons.forEach((b) => b.removeAttribute("data-active"));
      const label = id ? map[id] : null;
      if (label) byLabel(label)?.setAttribute("data-active", "");
    };
    const sections = Object.keys(map)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best: string | null = null;
        let ratio = 0;
        for (const [id, r] of visible) {
          if (r > ratio) {
            best = id;
            ratio = r;
          }
        }
        set(ratio > 0 ? best : null);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.01, 0.25, 0.5] },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      set(null);
    };
  }, []);
  return null;
}
