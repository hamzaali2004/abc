import { useEffect, useRef, useState, type PointerEvent, type WheelEvent } from "react";
import { ChevronLeft, ChevronRight, Instagram, Play, Volume2 } from "lucide-react";
import { founderTestimonials } from "@/components/FounderVideos";

const clips = founderTestimonials;
const total = clips.length;
const pad = (value: number) => String(value).padStart(2, "0");
const wrap = (value: number) => ((value % total) + total) % total;
// Signed distance on the ring, in the range -total/2 .. total/2.
const ringDelta = (value: number) => ((((value + total / 2) % total) + total) % total) - total / 2;
const cardGap = () => (window.innerWidth < 768 ? 170 : Math.min(280, window.innerWidth * 0.22));

// Wheel physics, in cards and milliseconds: a flick glides and slows, then a light spring
// clicks it into the nearest card. Scrolling the pinned story drives the same spring.
const FRICTION = 0.0042;
const SETTLE_SPEED = 0.0008;
const MAX_SPEED = 0.008;
const SPRING_K = 0.00005;
const SPRING_C = 0.0141;
const SCRUB_IDLE_MS = 500;

/**
 * A pinned, scroll-driven story. The section stays on screen while the visitor scrolls,
 * and each step of scroll turns the 3D wheel to the next founder. Drag or flick still works.
 * On small screens the section scrolls normally, with no pinning.
 */
export function ClientClipsCarousel() {
  const [active, setActive] = useState(0);
  const [sound, setSound] = useState(false);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const wheel = useRef({
    pos: 0,
    vel: 0,
    target: null as number | null,
    dragging: false,
    scrubbing: false,
    scrubTimer: 0,
    raf: 0,
    last: 0,
    activeIndex: 0,
    lastX: 0,
    samples: [] as { t: number; p: number }[],
    swiped: false,
    reduced: false,
  });

  const paint = () => {
    const w = wheel.current;
    const gap = cardGap();
    clips.forEach((_, index) => {
      const card = cardRefs.current[index];
      if (!card) return;
      const d = ringDelta(index - w.pos);
      const abs = Math.abs(d);
      card.style.transform = `translate3d(calc(-50% + ${(d * gap).toFixed(2)}px), -50%, ${(-abs * 260).toFixed(2)}px) rotateY(${(-d * 32).toFixed(3)}deg) scale(${(1 - abs * 0.12).toFixed(4)})`;
      card.style.opacity = String(Math.max(0, Math.min(1, 1 - abs * 0.3)));
      card.style.zIndex = String(Math.max(0, Math.round(10 - abs)));
      card.style.visibility = abs > 2.6 ? "hidden" : "visible";
      const shade = shadeRefs.current[index];
      if (shade) shade.style.opacity = String(Math.min(0.5, abs * 0.25));
    });
    const nearest = wrap(Math.round(w.pos));
    if (nearest !== w.activeIndex) {
      w.activeIndex = nearest;
      setActive(nearest);
      setSound(false);
    }
  };

  const frame = (now: number) => {
    const w = wheel.current;
    const elapsed = w.last ? Math.min(32, now - w.last) : 16;
    w.last = now;
    let remaining = elapsed;
    while (remaining > 0) {
      const h = Math.min(8, remaining);
      remaining -= h;
      if (w.dragging) continue;
      if (w.target === null) {
        w.vel *= Math.exp(-FRICTION * h);
        w.pos += w.vel * h;
        if (!w.scrubbing && Math.abs(w.vel) < SETTLE_SPEED) w.target = Math.round(w.pos);
      } else {
        const accel = SPRING_K * (w.target - w.pos) - SPRING_C * w.vel;
        w.vel += accel * h;
        w.pos += w.vel * h;
        if (!w.scrubbing && Math.abs(w.target - w.pos) < 0.0008 && Math.abs(w.vel) < 0.0008) {
          w.pos = w.target;
          w.vel = 0;
          w.target = null;
        }
      }
    }
    paint();
    const moving =
      w.dragging || w.scrubbing || w.target !== null || Math.abs(w.vel) > SETTLE_SPEED / 2;
    if (moving) {
      w.raf = requestAnimationFrame(frame);
    } else {
      w.raf = 0;
      w.last = 0;
    }
  };

  const kick = () => {
    const w = wheel.current;
    if (!w.raf) {
      w.last = 0;
      w.raf = requestAnimationFrame(frame);
    }
  };

  const glideTo = (target: number) => {
    const w = wheel.current;
    if (w.reduced) {
      w.pos = target;
      w.vel = 0;
      w.target = null;
      paint();
      return;
    }
    w.target = target;
    kick();
  };

  const glideToIndex = (index: number) => {
    const w = wheel.current;
    glideTo(w.pos + ringDelta(index - w.pos));
  };

  // Progress through the pinned section, 0 at its top and 1 at its end, mapped onto the ring.
  const scrollToChapter = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + (scrollable * index) / (total - 1),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const stepBy = (direction: number) => {
    const w = wheel.current;
    if (isPinned()) {
      scrollToChapter(clamp(w.activeIndex + direction));
      return;
    }
    glideTo(Math.round(w.pos) + direction);
  };

  const isPinned = () => window.matchMedia("(min-width: 768px)").matches && !reduced;
  const clamp = (value: number) => Math.max(0, Math.min(total - 1, value));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
      wheel.current.reduced = media.matches;
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Scroll drives the wheel: the section's progress maps onto the ring, and the spring follows it.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onScroll = () => {
      const media = window.matchMedia("(min-width: 768px)");
      if (!media.matches || wheel.current.reduced) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const w = wheel.current;
      w.scrubbing = true;
      window.clearTimeout(w.scrubTimer);
      w.scrubTimer = window.setTimeout(() => {
        w.scrubbing = false;
        kick();
      }, SCRUB_IDLE_MS);
      w.dragging = false;
      w.target = progress * (total - 1);
      kick();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(wheel.current.scrubTimer);
    };
  }, []);

  useEffect(() => {
    paint();
    window.addEventListener("resize", paint);
    return () => {
      window.removeEventListener("resize", paint);
      cancelAnimationFrame(wheel.current.raf);
      wheel.current.raf = 0;
    };
    // paint reads refs only, so the effect runs once.
  }, []);

  useEffect(() => {
    clips.forEach((_, index) => {
      const video = videoRefs.current[index];
      if (!video) return;
      const isActive = index === active;
      const near = Math.abs(ringDelta(index - wheel.current.pos)) <= 2.2;
      video.muted = !(isActive && sound);
      video.loop = !(isActive && sound);
      if (inView && near && !reduced) {
        void video.play().catch(() => {
          if (isActive) setSound(false);
        });
      } else {
        video.pause();
      }
    });
  }, [active, sound, inView, reduced]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const w = wheel.current;
    w.dragging = true;
    w.target = null;
    w.vel = 0;
    w.swiped = false;
    w.lastX = event.clientX;
    w.samples = [{ t: performance.now(), p: w.pos }];
    event.currentTarget.setPointerCapture(event.pointerId);
    kick();
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const w = wheel.current;
    if (!w.dragging) return;
    const dx = event.clientX - w.lastX;
    w.lastX = event.clientX;
    if (Math.abs(dx) > 0.5) w.swiped = true;
    w.pos -= dx / cardGap();
    const now = performance.now();
    w.samples.push({ t: now, p: w.pos });
    w.samples = w.samples.filter((sample) => now - sample.t < 120);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const w = wheel.current;
    if (!w.dragging) return;
    w.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const first = w.samples[0];
    const last = w.samples[w.samples.length - 1];
    w.vel =
      first && last && last.t - first.t > 0
        ? Math.max(-MAX_SPEED, Math.min(MAX_SPEED, (last.p - first.p) / (last.t - first.t)))
        : 0;
    kick();
  };

  const onWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    const w = wheel.current;
    const gap = cardGap();
    w.target = null;
    w.pos += event.deltaX / gap;
    w.vel = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, event.deltaX / gap / 16));
    kick();
  };

  const current = clips[active]!;

  return (
    <section
      ref={sectionRef}
      id="client-clips"
      aria-labelledby="client-clips-title"
      className="cw-section relative mx-auto max-w-[1300px] px-5 md:px-6"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") stepBy(1);
        if (event.key === "ArrowLeft") stepBy(-1);
      }}
    >
      <div aria-hidden="true" className="cw-glow" />

      <div className="cw-pin">
        <div className="cw-head">
          <div>
            <p className="eyebrow">Testimonials</p>
            <h2 id="client-clips-title" className="cw-title">
              Trading founders, in their own words.
            </h2>
          </div>
          <p className="cw-count font-mono text-[11px] tracking-[0.18em] text-foreground/45">
            {pad(active + 1)} / {pad(total)}
          </p>
        </div>

        <div
          className="cw-stage"
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false);
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onWheel={onWheel}
          data-held={held || undefined}
        >
          <div className="cw-floor" aria-hidden="true" />
          {clips.map((client, index) => {
            const isActive = index === active;
            return (
              <div
                key={client.name}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="cw-card"
                data-active={isActive || undefined}
              >
                <button
                  type="button"
                  className="cw-hit"
                  aria-label={
                    isActive
                      ? sound
                        ? `Mute ${client.name}`
                        : `Play ${client.name} with sound`
                      : `Show ${client.name}`
                  }
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => {
                    if (wheel.current.swiped) return;
                    if (isActive) setSound((on) => !on);
                    else glideToIndex(index);
                  }}
                >
                  <span className="cw-frame">
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el;
                      }}
                      className="cw-video"
                      src={client.src}
                      poster={client.poster}
                      style={{ objectPosition: client.position ?? "center 22%" }}
                      muted
                      loop
                      playsInline
                      preload="none"
                      onEnded={() => {
                        if (isActive) setSound(false);
                      }}
                    />
                    <span
                      ref={(el) => {
                        shadeRefs.current[index] = el;
                      }}
                      className="cw-shade"
                      aria-hidden="true"
                    />
                    <span className="cw-sheen" aria-hidden="true" />
                    {isActive && (
                      <span className="cw-tag" aria-hidden="true">
                        {sound ? (
                          <Volume2 size={14} />
                        ) : (
                          <Play size={13} fill="currentColor" strokeWidth={0} />
                        )}
                        {sound ? "Sound on" : "Tap to hear"}
                      </span>
                    )}
                  </span>
                </button>
                <div className="cw-caption">
                  <span className="cw-cname">{client.name}</span>
                  <span className="cw-crole">{client.title}</span>
                  {client.social && (
                    <a
                      href={client.social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${client.name} on Instagram (opens in a new tab)`}
                      className="cw-ig"
                      onClick={(event) => event.stopPropagation()}
                      onPointerDown={(event) => event.stopPropagation()}
                    >
                      <Instagram size={13} aria-hidden="true" />
                      <span>{client.social.handle}</span>
                      {client.social.followers && (
                        <span className="cw-ig-count">{client.social.followers}</span>
                      )}
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div key={current.name} className="cw-copy">
          <div className="cw-copy-main">
            <p className="cw-name">{current.name}</p>
            <p className="cw-role">{current.title}</p>
          </div>
          <blockquote className="cw-quote">“{current.quote}”</blockquote>
          {current.social && (
            <a
              href={current.social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${current.name} on Instagram (opens in a new tab)`}
              className="cw-ig cw-ig-inline"
            >
              <Instagram size={13} aria-hidden="true" />
              <span>{current.social.handle}</span>
              {current.social.followers && (
                <span className="cw-ig-count">{current.social.followers}</span>
              )}
            </a>
          )}
        </div>

        <div className="cw-dock">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous founder"
            className="cw-arrow"
          >
            <ChevronLeft size={18} />
          </button>
          <ol className="flex items-center gap-2">
            {clips.map((client, index) => (
              <li key={client.name}>
                <button
                  type="button"
                  onClick={() => (isPinned() ? scrollToChapter(index) : glideToIndex(index))}
                  aria-label={`Show ${client.name}`}
                  aria-current={index === active ? "true" : undefined}
                  className="cw-segment"
                  data-active={index === active || undefined}
                />
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next founder"
            className="cw-arrow"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
