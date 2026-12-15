import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * One persistent way to act on phones: a "Get my free teardown" bar that appears once the hero
 * is gone, and steps aside whenever another orange CTA is already on screen (a section's own
 * button, the final CTA, the site footer) or the menu is open. Never two identical buttons in view.
 */
export function FloatingBrief() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".sw-hero");
    const blockers = [
      ...document.querySelectorAll<HTMLElement>(
        "a.sw-solid, #contact, #about, #client-clips .cw-dock",
      ),
    ].filter((el) => !el.closest(".sw-float"));
    let pastHero = false;
    const inView = new Set<Element>();
    const sync = () => {
      const menuOpen = !!document.querySelector(".mobile-sheet.translate-y-0");
      setShow(pastHero && inView.size === 0 && !menuOpen);
    };
    const heroIo = new IntersectionObserver(([e]) => {
      pastHero = !e?.isIntersecting;
      sync();
    });
    const blockIo = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      sync();
    });
    if (hero) heroIo.observe(hero);
    blockers.forEach((el) => blockIo.observe(el));
    const mo = new MutationObserver(sync);
    const sheet = document.querySelector(".mobile-sheet");
    if (sheet) mo.observe(sheet, { attributes: true, attributeFilter: ["class"] });
    return () => {
      heroIo.disconnect();
      blockIo.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className="sw-float" data-show={show || undefined}>
      <a
        className="sw-btn sw-solid sw-btn-lg"
        href="/contact"
        tabIndex={show ? 0 : -1}
        aria-hidden={!show}
      >
        Get my free teardown <ArrowUpRight className="sw-arr size-4" />
      </a>
    </div>
  );
}
