import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Instagram } from "@/components/icons";
import { founderTestimonials } from "@/components/FounderVideos";
import { SwissHalftone } from "@/components/swiss/SwissHalftone";

/**
 * Löyly drift halftone quote stage: single monumental quote over a subtle halftone drift field,
 * tactile pip switcher, and clean founder attribution.
 */
export function TextTestimonials() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const items = founderTestimonials;
  const current = items[idx] ?? items[0]!;

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setIdx((v) => (v + 1) % items.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  const step = (dir: number) => {
    setPaused(true);
    setIdx((v) => (v + dir + items.length) % items.length);
  };

  return (
    <section
      id="testimonials"
      className="sw-quotes ink bg-background text-foreground"
      aria-labelledby="quotes-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="sw-quotes-inner">
        <div className="sw-shead">
          <p className="eyebrow">In their words</p>
          <h2 id="quotes-title">Don’t take our word for it.</h2>
          <p>
            Founders and trading desks who started with our web platforms and digital systems, in
            their own words.
          </p>
        </div>

        <div className="sw-quote-stage" aria-live="polite">
          <SwissHalftone kind="drift" quiet=".sw-quote-body, .sw-quote-foot" />

          <div className="sw-quote-head">
            <span className="sw-quote-mark" aria-hidden="true">
              “
            </span>
            <span className="sw-quote-count font-mono">
              0{idx + 1} / 0{items.length}
            </span>
          </div>

          <blockquote key={current.name} className="sw-quote-body sw-roll">
            “{current.quote}”
          </blockquote>

          <div className="sw-quote-foot">
            <div className="sw-quote-who">
              <img
                src={current.poster}
                alt={current.name}
                width={56}
                height={56}
                loading="lazy"
                className="sw-quote-avatar"
                data-round="true"
              />
              <div>
                <p className="sw-quote-name">{current.name}</p>
                <p className="sw-quote-role">{current.title}</p>
                {current.social && (
                  <a
                    href={current.social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${current.name} on Instagram (opens in a new tab)`}
                    className="sw-quote-ig"
                  >
                    <Instagram className="size-3.5" aria-hidden="true" />
                    <span>{current.social.handle}</span>
                    {current.social.followers && (
                      <span className="sw-quote-followers">{current.social.followers}</span>
                    )}
                  </a>
                )}
              </div>
            </div>

            <div className="sw-quote-nav">
              <div className="sw-quote-pips" role="tablist" aria-label="Select founder quote">
                {items.map((item, k) => (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={k === idx}
                    aria-label={`Read quote from ${item.name}`}
                    onClick={() => {
                      setPaused(true);
                      setIdx(k);
                    }}
                    className="sw-quote-pip"
                  />
                ))}
              </div>
              <div className="sw-quote-arrows">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous founder quote"
                  className="sw-quote-arrow"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next founder quote"
                  className="sw-quote-arrow"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
