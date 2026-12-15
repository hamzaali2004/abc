import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Maximize2, Minimize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { AUDIO_CUES, soundEngine } from "./vsl/soundEngine";
import {
  SceneBottleneck,
  SceneCoreEngine,
  SceneProof,
  SceneQuietAuthority,
  SceneRiskGate,
  SceneSecurityPromise,
  SceneSignOff,
} from "./vsl/VslScenes";

const TOTAL_DURATION_MS = 42000;
const REDUCED_MOTION_STILL_MS = 16400;

const VSL_CHAPTERS = [
  { atMs: 0, label: "Authority" },
  { atMs: 6000, label: "Bottleneck" },
  { atMs: 13000, label: "Imperio Core" },
  { atMs: 20000, label: "Risk Gate" },
  { atMs: 28000, label: "Verified Proof" },
  { atMs: 35000, label: "Private Stack" },
  { atMs: 38000, label: "Launch" },
] as const;

function getChapterLabel(ms: number) {
  let active: (typeof VSL_CHAPTERS)[number] = VSL_CHAPTERS[0];
  for (const chapter of VSL_CHAPTERS) {
    if (ms >= chapter.atMs) active = chapter;
  }
  return active.label;
}

function formatSec(ms: number) {
  const s = Math.max(0, Math.min(42, Math.floor(ms / 1000)));
  return `0:${String(s).padStart(2, "0")}`;
}

function renderActiveScene(elapsedMs: number) {
  if (elapsedMs < 6000) {
    return <SceneQuietAuthority sceneTimeMs={elapsedMs} />;
  }
  if (elapsedMs < 13000) {
    return <SceneBottleneck sceneTimeMs={elapsedMs - 6000} />;
  }
  if (elapsedMs < 20000) {
    return <SceneCoreEngine sceneTimeMs={elapsedMs - 13000} />;
  }
  if (elapsedMs < 28000) {
    return <SceneRiskGate sceneTimeMs={elapsedMs - 20000} />;
  }
  if (elapsedMs < 35000) {
    return <SceneProof sceneTimeMs={elapsedMs - 28000} />;
  }
  if (elapsedMs < 38000) {
    return <SceneSecurityPromise sceneTimeMs={elapsedMs - 35000} />;
  }
  return <SceneSignOff sceneTimeMs={elapsedMs - 38000} />;
}

export function VslShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const scrubRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(0.65);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [muted, setMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPortraitViewport, setIsPortraitViewport] = useState(false);
  const [renderMode, setRenderMode] = useState(false);

  const elapsedRef = useRef(0);
  const firedCuesRef = useRef<Set<string>>(new Set());
  const stageTapRef = useRef<{ x: number; y: number } | null>(null);

  const seekTo = useCallback((targetMs: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_DURATION_MS - 1, targetMs));
    elapsedRef.current = clamped;
    setElapsedMs(clamped);
    soundEngine.seekTo(clamped);
    firedCuesRef.current.clear();
    for (const cue of AUDIO_CUES) {
      if (cue.atMs <= clamped) {
        firedCuesRef.current.add(cue.id);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isRender = new URLSearchParams(window.location.search).get("vslRender") === "1";
    if (!isRender) return;

    setRenderMode(true);
    setScale(1);
    document.documentElement.classList.add("vsl-render-mode");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const w = window as Window & { __vslSetElapsed?: (ms: number) => void };
    w.__vslSetElapsed = (ms: number) => {
      flushSync(() => {
        elapsedRef.current = ms;
        setElapsedMs(ms);
      });
    };

    return () => {
      document.documentElement.classList.remove("vsl-render-mode");
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      delete w.__vslSetElapsed;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const syncOrientation = () => {
      setIsPortraitViewport(window.innerHeight > window.innerWidth);
    };
    syncOrientation();
    window.addEventListener("resize", syncOrientation);
    return () => window.removeEventListener("resize", syncOrientation);
  }, []);

  const rotateFullscreenStage = isFullscreen && isPortraitViewport && !renderMode;

  useEffect(() => {
    if (renderMode) {
      setScale(1);
      return;
    }
    const container = stageContainerRef.current;
    if (!container) return;

    const updateScale = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width > 0 && height > 0) {
        setScale(Math.min(width / 1920, height / 1080));
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(container);
    window.addEventListener("resize", updateScale);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, [isFullscreen, rotateFullscreenStage, renderMode]);

  useEffect(() => {
    if (renderMode) return;

    const onFullscreenChange = () => {
      const active = document.fullscreenElement === frameRef.current;
      if (!active && document.fullscreenElement === null) {
        setIsFullscreen((prev) => (prev ? false : prev));
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
        if (document.fullscreenElement === frameRef.current) {
          void document.exitFullscreen().catch(() => {});
        }
      }
    };

    if (isFullscreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    document.addEventListener("fullscreenchange", onFullscreenChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isFullscreen, renderMode]);

  useEffect(() => {
    if (renderMode) return;
    const section = sectionRef.current;
    if (!section) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let rafId: number | null = null;
    let lastTs: number | null = null;

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTs = null;
    };

    const tick = (now: number) => {
      const shouldPlay =
        (visible || isFullscreen) &&
        !document.hidden &&
        !motionQuery.matches &&
        !isPaused &&
        !isDragging;
      if (!shouldPlay) {
        stopLoop();
        return;
      }

      if (lastTs === null) {
        lastTs = now;
      }
      const delta = Math.min(64, Math.max(0, now - lastTs));
      lastTs = now;

      const prevElapsed = elapsedRef.current;
      const clockMs = soundEngine.getClockTimeMs();
      const rawNext = prevElapsed + delta;
      const wrapped =
        clockMs !== null ? clockMs < prevElapsed - 1000 : rawNext >= TOTAL_DURATION_MS;
      const nextElapsed =
        clockMs !== null ? clockMs : wrapped ? rawNext % TOTAL_DURATION_MS : rawNext;

      if (wrapped) {
        firedCuesRef.current.clear();
      }

      if (soundEngine.isEnabled() && soundEngine.usesProceduralFallback()) {
        for (const cue of AUDIO_CUES) {
          if (firedCuesRef.current.has(cue.id)) continue;
          const crossed = wrapped
            ? cue.atMs <= nextElapsed
            : cue.atMs >= prevElapsed && cue.atMs <= nextElapsed;
          if (crossed) {
            firedCuesRef.current.add(cue.id);
            cue.trigger();
          }
        }
      }

      elapsedRef.current = nextElapsed;
      setElapsedMs(nextElapsed);
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (motionQuery.matches) {
        stopLoop();
        soundEngine.setPaused(true);
        elapsedRef.current = REDUCED_MOTION_STILL_MS;
        setElapsedMs(REDUCED_MOTION_STILL_MS);
        return;
      }

      if ((visible || isFullscreen) && !document.hidden && !isPaused && !isDragging) {
        soundEngine.setPaused(false);
        if (rafId === null) {
          lastTs = null;
          rafId = requestAnimationFrame(tick);
        }
      } else {
        soundEngine.setPaused(true);
        stopLoop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        syncLoop();
      },
      { threshold: 0.25 },
    );

    const warmObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          soundEngine.warm();
          warmObserver.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    warmObserver.observe(section);

    observer.observe(section);
    document.addEventListener("visibilitychange", syncLoop);
    motionQuery.addEventListener("change", syncLoop);
    syncLoop();

    return () => {
      stopLoop();
      warmObserver.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncLoop);
      motionQuery.removeEventListener("change", syncLoop);
    };
  }, [isFullscreen, isPaused, isDragging, renderMode]);

  useEffect(() => {
    return () => {
      soundEngine.dispose();
    };
  }, []);

  const toggleSound = async () => {
    if (muted) {
      await soundEngine.unlock(elapsedRef.current);
      if (soundEngine.usesProceduralFallback()) {
        soundEngine.playSubBloom(0.45);
        soundEngine.playFeltChord([146.83, 220.0, 293.66], 1.8, 0.03, 0.06);
      }
      setMuted(false);
    } else {
      soundEngine.mute();
      setMuted(true);
    }
  };

  const togglePlay = () => {
    setIsPaused((prev) => !prev);
  };

  const toggleFullscreen = async () => {
    const frame = frameRef.current;
    if (!frame) return;

    if (!isFullscreen) {
      setIsFullscreen(true);
      if (typeof frame.requestFullscreen === "function") {
        try {
          await frame.requestFullscreen();
          const orientation = screen.orientation as ScreenOrientation & {
            lock?: (orientation: string) => Promise<void>;
          };
          await orientation?.lock?.("landscape").catch(() => {});
        } catch {
          // Overlay fallback handles full-viewport landscape rotation smoothly on iOS Safari
        }
      }
    } else {
      setIsFullscreen(false);
      try {
        const orientation = screen.orientation as ScreenOrientation & { unlock?: () => void };
        orientation?.unlock?.();
      } catch {
        // Ignore if unsupported
      }
      if (document.fullscreenElement === frame) {
        try {
          await document.exitFullscreen();
        } catch {
          // Safe cleanup
        }
      }
    }
  };

  const seekFromPointer = (clientX: number, clientY: number) => {
    const bar = scrubRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const ratio = rotateFullscreenStage
      ? rect.height > 0
        ? Math.max(0, Math.min(1, (clientY - rect.top) / rect.height))
        : 0
      : rect.width > 0
        ? Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
        : 0;
    seekTo(ratio * TOTAL_DURATION_MS);
  };

  const progressPct = Math.min(100, Math.max(0, (elapsedMs / TOTAL_DURATION_MS) * 100));
  const activeChapter = getChapterLabel(elapsedMs);

  return (
    <section
      ref={sectionRef}
      id="film"
      aria-label="Imperio product film"
      className="sw-film-sec bg-background py-14 md:py-24"
    >
      <div
        data-cinema={!renderMode && !isFullscreen ? "aperture" : undefined}
        className="cinema-aperture mx-auto max-w-[1360px] px-[var(--sw-pad)]"
      >
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--sw-rule)] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span className="flex items-center gap-2 text-foreground">
            <span className="inline-block size-1.5 bg-primary" aria-hidden="true" />
            00 / Infrastructure Briefing Film
          </span>
          <span>0:42 · MT5, TradeLocker &amp; Private Core</span>
        </div>
        <div
          ref={frameRef}
          onPointerDown={(e) => {
            stageTapRef.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            if (renderMode || !stageTapRef.current) return;
            const moved = Math.hypot(
              e.clientX - stageTapRef.current.x,
              e.clientY - stageTapRef.current.y,
            );
            stageTapRef.current = null;
            if (moved <= 8) togglePlay();
          }}
          onPointerCancel={() => {
            stageTapRef.current = null;
          }}
          className={
            renderMode || isFullscreen
              ? "fixed inset-0 z-[9999] overflow-hidden bg-[#000000]"
              : "group relative aspect-video w-full cursor-pointer overflow-hidden border border-[var(--sw-rule)] bg-[#000000]"
          }
        >
          <div
            ref={stageContainerRef}
            style={
              rotateFullscreenStage
                ? {
                    width: "100dvh",
                    height: "100dvw",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%) rotate(90deg)",
                  }
                : undefined
            }
            className={
              rotateFullscreenStage
                ? "absolute overflow-hidden bg-[#000000]"
                : "relative size-full overflow-hidden"
            }
          >
            <div
              className="vsl-stage pointer-events-none absolute left-1/2 top-1/2 h-[1080px] w-[1920px] select-none bg-[#000000]"
              style={{
                transform: `translate(-50%, -50%) scale(${scale})`,
                transformOrigin: "center center",
              }}
            >
              {renderActiveScene(elapsedMs)}
            </div>

            {!renderMode && isPaused && (
              <div className="pointer-events-none absolute inset-0 z-[8] flex items-center justify-center bg-black/35">
                <div className="flex items-center gap-2.5 rounded-lg border border-white/20 bg-black/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-xl">
                  <Play className="size-3.5 fill-current text-primary" />
                  <span>Paused · Tap to resume</span>
                </div>
              </div>
            )}

            {!renderMode && (
              <div
                onPointerDown={(e) => e.stopPropagation()}
                onPointerUp={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                className={`absolute inset-x-0 bottom-0 z-10 flex cursor-default flex-col gap-1.5 bg-gradient-to-t from-black/90 via-black/45 to-transparent sm:gap-2 ${
                  isFullscreen
                    ? "px-5 pt-8 pb-4 sm:px-7 sm:pb-5"
                    : "px-3 pt-6 pb-2.5 sm:px-5 sm:pt-10 sm:pb-4"
                }`}
              >
                {/* Interactive seek scrubber with scene markers */}
                <div
                  ref={scrubRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="Seek 42-second product film"
                  aria-valuemin={0}
                  aria-valuemax={42}
                  aria-valuenow={Math.round(elapsedMs / 1000)}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setIsDragging(true);
                    seekFromPointer(e.clientX, e.clientY);
                  }}
                  onPointerMove={(e) => {
                    if (isDragging) seekFromPointer(e.clientX, e.clientY);
                  }}
                  onPointerUp={() => setIsDragging(false)}
                  onPointerCancel={() => setIsDragging(false)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") {
                      e.preventDefault();
                      seekTo(elapsedRef.current + 2000);
                    } else if (e.key === "ArrowLeft") {
                      e.preventDefault();
                      seekTo(elapsedRef.current - 2000);
                    } else if (e.key === " " || e.key === "Enter") {
                      e.preventDefault();
                      togglePlay();
                    }
                  }}
                  className="group/scrub relative flex h-5 w-full cursor-pointer touch-none items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/15 transition-[height] duration-150 group-hover/scrub:h-1.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-white/85 to-[#FF5500]"
                      style={{ width: `${progressPct}%` }}
                    />
                    {VSL_CHAPTERS.slice(1).map((c) => (
                      <span
                        key={c.atMs}
                        aria-hidden="true"
                        className="absolute inset-y-0 w-[1.5px] bg-black/75"
                        style={{ left: `${(c.atMs / TOTAL_DURATION_MS) * 100}%` }}
                      />
                    ))}
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 shadow-sm transition-opacity duration-150 group-hover/scrub:opacity-100"
                    style={{ left: `${progressPct}%` }}
                  />
                </div>

                {/* Transport controls row */}
                <div className="flex items-center justify-between gap-2 sm:gap-3">
                  <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPaused ? "Play product film" : "Pause product film"}
                      className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white backdrop-blur-2xl transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {isPaused ? (
                        <Play className="size-3.5 translate-x-[0.5px] fill-current" />
                      ) : (
                        <Pause className="size-3.5 fill-current" />
                      )}
                    </button>
                    <div className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] tabular-nums tracking-[0.02em] text-white/85 sm:gap-2">
                      <span className="shrink-0 whitespace-nowrap">
                        {formatSec(elapsedMs)} <span className="text-white/40">/ 0:42</span>
                      </span>
                      <span aria-hidden="true" className="shrink-0 text-white/30">
                        ·
                      </span>
                      <span className="truncate text-white/70">{activeChapter}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onPointerEnter={() => soundEngine.warm()}
                      onFocus={() => soundEngine.warm()}
                      onClick={() => void toggleSound()}
                      aria-label={muted ? "Unmute product film" : "Mute product film"}
                      className="flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.06] px-3 text-[11px] font-medium tracking-[-0.01em] text-white backdrop-blur-2xl transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-2 sm:px-3.5 sm:text-[12px]"
                    >
                      {muted ? (
                        <Volume2 className="size-3.5 text-primary" />
                      ) : (
                        <VolumeX className="size-3.5 text-white/75" />
                      )}
                      <span>{muted ? "Unmute" : "Mute"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void toggleFullscreen()}
                      aria-label={
                        isFullscreen
                          ? "Exit fullscreen"
                          : isPortraitViewport
                            ? "Expand film in landscape"
                            : "Fullscreen product film"
                      }
                      title={
                        isFullscreen
                          ? "Exit fullscreen"
                          : isPortraitViewport
                            ? "Expand film in landscape"
                            : "Fullscreen"
                      }
                      className="flex h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 text-[11px] font-medium text-white backdrop-blur-2xl transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-9 sm:px-0"
                    >
                      {isFullscreen ? (
                        <Minimize2 className="size-3.5 text-white/90" />
                      ) : (
                        <>
                          <Maximize2 className="size-3.5 text-white/90" />
                          {isPortraitViewport && <span className="md:hidden">Expand</span>}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
