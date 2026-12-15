import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import josefPoster from "@/assets/testimonials/josef-rakich.webp";
import adrianPoster from "@/assets/testimonials/adrian-mudronja.webp";
import radinPoster from "@/assets/testimonials/radin-jahromi.webp";
import jamiePoster from "@/assets/testimonials/jamie-portrait.webp";
import lukePoster from "@/assets/testimonials/luke-bridges.webp";

type Social = { handle: string; url: string; followers?: string };
type Client = {
  src: string;
  poster: string;
  name: string;
  title: string;
  quote: string;
  social?: Social;
  position?: string;
};

const featured: Client[] = [
  {
    src: "/testimonials/JosefRakich.mp4",
    poster: josefPoster,
    name: "Josef Rakich",
    title: "Founder, Josef Rakich",
    quote:
      "The three websites they built me have been the highest-converting websites that I’ve ever had in 15 years.",
    social: {
      handle: "@josefrakich",
      url: "https://www.instagram.com/josefrakich",
      followers: "672K",
    },
    position: "center 20%",
  },
  {
    src: "/testimonials/project-1_3.mp4",
    poster: adrianPoster,
    name: "Adrian M.",
    title: "Prop Firm Founder",
    quote:
      "The quality and attention to detail is insane. Definitely recommend them for anyone looking for serious digital work.",
    social: { handle: "@aj.currency", url: "https://www.instagram.com/aj.currency/?hl=en" },
    position: "center 26%",
  },
  {
    src: "/testimonials/project-2_1.mp4",
    poster: radinPoster,
    name: "Radin Jahromi",
    title: "Founder, Radz Live",
    quote: "The website was done so quickly and it was beautifully done.",
    social: { handle: "@radinjahromi", url: "https://www.instagram.com/radinjahromi/?hl=en" },
    position: "center 22%",
  },
];

const supporting: Client[] = [
  {
    src: "/testimonials/jamie-portrait.mp4",
    poster: jamiePoster,
    name: "Jamie Onufrak",
    title: "CEO, Outbound Innovations",
    quote:
      "They did a great job listening to exactly what I wanted and delivering the exact result I was looking for.",
    position: "center 22%",
  },
  {
    src: "/testimonials/project-5_3.mp4",
    poster: lukePoster,
    name: "Luke Bridges",
    title: "Founder, LMB Trading",
    quote: "They nailed the design exactly as I wanted it.",
    social: { handle: "@bridgesluke", url: "https://www.instagram.com/bridgesluke/" },
    position: "center 22%",
  },
];

export const founderTestimonials = [...featured, ...supporting];

function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TestimonialTile({
  client,
  index,
  activeAudioName,
  onToggleAudio,
}: {
  client: Client;
  index: number;
  activeAudioName: string | null;
  onToggleAudio: (name: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const visibleRef = useRef(false);
  const isMuted = activeAudioName !== client.name;
  const mutedRef = useRef(isMuted);
  mutedRef.current = isMuted;

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (!mutedRef.current) {
        if (!visibleRef.current || document.hidden) {
          video.pause();
          video.muted = true;
          video.loop = true;
          onToggleAudio(client.name);
        }
        return;
      }
      video.muted = true;
      video.loop = true;
      if (visibleRef.current && !document.hidden && !reducedMotion.matches) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? false;
        syncPlayback();
      },
      { rootMargin: "180px 0px", threshold: 0.05 },
    );

    observer.observe(container);
    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotion.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotion.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, [client.name, onToggleAudio]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      video.muted = true;
      video.loop = true;
      if (
        visibleRef.current &&
        !document.hidden &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
      return;
    }

    video.muted = false;
    video.loop = false;
    if (video.paused) {
      void video.play().catch(() => {
        if (!mutedRef.current) onToggleAudio(client.name);
      });
    }
  }, [isMuted, client.name, onToggleAudio]);

  const warmVideo = () => {
    const video = videoRef.current;
    if (!video || video.preload === "auto") return;
    video.preload = "auto";
  };

  const handleToggle = () => {
    const video = videoRef.current;
    if (video) {
      if (mutedRef.current) {
        video.muted = false;
        video.loop = false;
        try {
          video.currentTime = 0;
        } catch {
          // ignore if metadata is still loading
        }
        void video.play().catch(() => {
          if (!mutedRef.current) onToggleAudio(client.name);
        });
      } else {
        video.muted = true;
        video.loop = true;
        if (
          !visibleRef.current ||
          document.hidden ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          video.pause();
        }
      }
    }
    onToggleAudio(client.name);
  };

  return (
    <article
      data-reveal
      className={`fv-tile group min-w-0${isMuted ? "" : " fv-audio-on"}`}
      style={{ "--fv-col": (index % 3) - 1 } as React.CSSProperties}
    >
      <div
        ref={containerRef}
        onClick={handleToggle}
        onPointerEnter={warmVideo}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggle();
          }
        }}
        aria-label={
          isMuted ? `Unmute ${client.name} testimonial` : `Mute ${client.name} testimonial`
        }
        className="fv-media relative aspect-[9/16] w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <img
          src={client.poster}
          alt=""
          aria-hidden="true"
          className="fv-frame pointer-events-none absolute inset-0 size-full object-cover"
          style={{ objectPosition: client.position ?? "center 22%" }}
        />
        <video
          ref={videoRef}
          className="fv-frame absolute inset-0 z-[1] size-full object-cover"
          style={{ objectPosition: client.position ?? "center 22%" }}
          src={client.src}
          poster={client.poster}
          preload="none"
          muted={isMuted}
          loop={isMuted}
          playsInline
          disablePictureInPicture
          onEnded={() => {
            if (!mutedRef.current) onToggleAudio(client.name);
          }}
          onError={() => {
            if (!mutedRef.current) onToggleAudio(client.name);
          }}
        />

        <span className="fv-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div aria-hidden="true" className="fv-scrim" />
        <span aria-hidden="true" className="fv-corner fv-corner-tl" />
        <span aria-hidden="true" className="fv-corner fv-corner-tr" />
        <span aria-hidden="true" className="fv-corner fv-corner-bl" />
        <span aria-hidden="true" className="fv-corner fv-corner-br" />
        <span aria-hidden="true" className="fv-active-bar" />

        <button
          type="button"
          onPointerDown={warmVideo}
          onFocus={warmVideo}
          onClick={(e) => {
            e.stopPropagation();
            handleToggle();
          }}
          aria-label={isMuted ? `Unmute ${client.name}` : `Mute ${client.name}`}
          className={`fv-audio-control absolute left-3 top-3 z-[4] inline-flex size-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
            isMuted
              ? "border-border bg-background/65 text-foreground hover:bg-background/80"
              : "border-primary/75 bg-primary/25 text-primary"
          }`}
        >
          {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
        </button>

        <div className="fv-identity absolute inset-x-3.5 bottom-3.5 z-[3] flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[14px] font-medium tracking-[-0.01em] text-foreground">
              {client.name}
            </h3>
            <div className="mt-0.5 truncate font-mono text-[11px] uppercase tracking-[0.08em] text-foreground/75">
              {client.title}
              {client.social?.followers ? ` · ${client.social.followers}` : ""}
            </div>
          </div>

          {client.social && (
            <a
              href={client.social.url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Verify ${client.name} on Instagram (opens in a new tab)`}
              className="fv-social-link inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background/50 text-foreground/85 backdrop-blur-md transition-colors hover:border-primary/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <InstagramIcon size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function FounderVideos() {
  const [activeAudioName, setActiveAudioName] = useState<string | null>(null);

  const toggleAudio = useCallback((name: string) => {
    setActiveAudioName((prev) => (prev === name ? null : name));
  }, []);

  return (
    <section
      id="founders"
      data-cinema="founders"
      className="founder-videos relative mx-auto max-w-[1300px] px-5 py-24 md:px-6 md:py-36"
    >
      <div className="founder-heading sw-shead">
        <div className="flex items-center justify-between gap-6">
          <p className="eyebrow">Client track record</p>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/45 md:block">
            05 client clips · tap to hear
          </p>
        </div>
        <h2 data-reveal className="mt-6 max-w-2xl text-[40px] font-medium md:text-[56px]">
          We built their prop firm sites. Now we automate their backend.
        </h2>
        <p className="mt-6 max-w-xl text-[17px] leading-[1.6]">
          Founders and trading desks who started with our high-converting web platforms and digital
          systems, and scale on our private backend infrastructure.
        </p>
      </div>
      <p data-reveal className="founder-bridge">
        <span>Customer-facing sites built to convert.</span>
        <strong>Private backend infrastructure built to scale.</strong>
      </p>

      <div className="founder-grid">
        {founderTestimonials.map((client, index) => (
          <TestimonialTile
            key={client.name}
            client={client}
            index={index}
            activeAudioName={activeAudioName}
            onToggleAudio={toggleAudio}
          />
        ))}
      </div>
    </section>
  );
}
