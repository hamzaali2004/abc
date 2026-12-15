import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type ChannelId = "voice" | "reasoning" | "data" | "execute" | "dispatch" | "core";

const channels: Record<
  ChannelId,
  { label: string; state: string; latency: string; telemetry: string }
> = {
  voice: {
    label: "INGEST",
    state: "SAMPLE FEED",
    latency: "12 MS",
    telemetry: "MT5 + Discord ingest · NFP spike queue isolated (12 ms)",
  },
  reasoning: {
    label: "RULE CHECK",
    state: "RULES VERIFIED",
    latency: "14 MS",
    telemetry: "Drawdown, IP match & news window rules verified (14 ms)",
  },
  data: {
    label: "PRIVATE VAULT",
    state: "ISOLATED VPC",
    latency: "08 MS",
    telemetry: "Trader KYC & trade ledger sealed inside your VPC (08 ms)",
  },
  execute: {
    label: "RISK GATE",
    state: "PAYOUT GATE",
    latency: "06 MS",
    telemetry: "Deterministic payout audit gate · ready for human sign-off",
  },
  dispatch: {
    label: "DISPATCH",
    state: "SENT",
    latency: "14 MS",
    telemetry: "Approved payout & Intercom ticket queued for release (14 ms)",
  },
  core: {
    label: "CORE / 01",
    state: "ISOLATED",
    latency: "03 MS",
    telemetry: "Dedicated orchestration core · zero public model training",
  },
};

const cascadeOrder: ChannelId[] = ["voice", "reasoning", "data", "execute", "core", "dispatch"];

const modules: Array<{
  id: Exclude<ChannelId, "execute" | "core">;
  x: number;
  y: number;
  code: string;
  detail: string;
}> = [
  { id: "voice", x: 34, y: 112, code: "01 / INGEST", detail: "MT5 / DISCORD" },
  { id: "reasoning", x: 238, y: 100, code: "02 / RULE CHECK", detail: "RISK & RULES" },
  { id: "data", x: 34, y: 274, code: "03 / PRIVATE VAULT", detail: "ISOLATED KYC" },
  { id: "dispatch", x: 474, y: 342, code: "05 / DISPATCH", detail: "INTERCOM / PAYOUTS" },
];

const routes: Array<{ id: "voice" | "reasoning" | "data" | "dispatch"; d: string }> = [
  { id: "voice", d: "M174 152H205L238 152" },
  { id: "reasoning", d: "M398 152H430V220H474" },
  { id: "data", d: "M174 314H205L238 314H398H430V278H474" },
  { id: "dispatch", d: "M537 316V342" },
];

export function EngineBlade() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<ChannelId | null>(null);
  const [hovered, setHovered] = useState<ChannelId | null>(null);
  const [focused, setFocused] = useState<ChannelId | null>(null);
  const [cascadeIdx, setCascadeIdx] = useState(0);

  const manualActive = focused ?? hovered ?? selected;

  useEffect(() => {
    const el = rootRef.current;
    if (!el || manualActive !== null) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let timer = 0;

    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    };

    const start = () => {
      stop();
      if (!visible || document.hidden || motion.matches) return;
      timer = window.setInterval(() => {
        setCascadeIdx((prev) => (prev + 1) % cascadeOrder.length);
      }, 2400);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) start();
      else stop();
    });

    observer.observe(el);
    start();
    document.addEventListener("visibilitychange", start);
    motion.addEventListener("change", start);

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", start);
      motion.removeEventListener("change", start);
    };
  }, [manualActive]);

  const cascadeActive: ChannelId = cascadeOrder[cascadeIdx] ?? "voice";
  const active = manualActive;
  const displayActive = manualActive ?? cascadeActive;
  const readout = channels[displayActive];

  const choose = (id: ChannelId) => setSelected((current) => (current === id ? null : id));
  const keyChoose = (event: KeyboardEvent<SVGGElement>, id: ChannelId) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    choose(id);
  };
  const inspect = (id: ChannelId, pointerType: string) => {
    if (pointerType !== "touch") setHovered(id);
  };

  const isRouteMatched = (
    channel: ChannelId | null,
    routeId: "voice" | "reasoning" | "data" | "dispatch",
  ) =>
    channel === routeId ||
    (channel === "execute" && routeId === "data") ||
    (channel === "core" &&
      (routeId === "reasoning" || routeId === "data" || routeId === "dispatch"));

  const isRouteActive = (routeId: "voice" | "reasoning" | "data" | "dispatch") =>
    isRouteMatched(active, routeId);

  const isRouteCascade = (routeId: "voice" | "reasoning" | "data" | "dispatch") =>
    active === null && isRouteMatched(cascadeActive, routeId);

  const isRouteMuted = (routeId: "voice" | "reasoning" | "data" | "dispatch") =>
    active !== null && !isRouteActive(routeId);

  return (
    <div
      ref={rootRef}
      className="engine-blade"
      data-active={active ?? "idle"}
      data-cascade={active === null ? cascadeActive : "manual"}
    >
      <div className="engine-aura" aria-hidden="true" />
      <div className="hero-engine">
        <svg
          className="engine-blade-svg"
          viewBox="0 0 780 590"
          role="group"
          aria-labelledby="engine-title engine-description"
        >
          <title id="engine-title">Imperio private infrastructure core</title>
          <desc id="engine-description">
            An interactive pipeline covering ingest, rule check, private KYC vault, risk gate, and
            payout dispatch. Select any node tab to inspect its illustrative readout.
          </desc>
          <defs>
            <linearGradient id="blade-metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" className="blade-metal-start" />
              <stop offset=".42" className="blade-metal-mid" />
              <stop offset="1" className="blade-metal-end" />
            </linearGradient>
            <linearGradient id="blade-glass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="blade-glass-start" />
              <stop offset="1" className="blade-glass-end" />
            </linearGradient>
            <linearGradient id="blade-module-glass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="blade-module-glass-start" />
              <stop offset="1" className="blade-module-glass-end" />
            </linearGradient>
            <linearGradient id="blade-glare" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" className="blade-glare-clear" />
              <stop offset=".34" className="blade-glare-clear" />
              <stop offset=".5" className="blade-glare-light" />
              <stop offset=".64" className="blade-glare-clear" />
              <stop offset="1" className="blade-glare-clear" />
            </linearGradient>
            <linearGradient id="blade-glare-sweep" x1="0" y1="0" x2="1" y2="0.45">
              <stop offset="0" className="blade-glare-clear" />
              <stop offset=".42" className="blade-glare-clear" />
              <stop offset=".5" className="blade-glare-sheen" />
              <stop offset=".58" className="blade-glare-clear" />
              <stop offset="1" className="blade-glare-clear" />
            </linearGradient>
            <linearGradient id="blade-edge-light" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" className="blade-edge-dim" />
              <stop offset=".52" className="blade-edge-bright" />
              <stop offset="1" className="blade-edge-dim" />
            </linearGradient>
            <linearGradient id="blade-scan-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="blade-scan-clear" />
              <stop offset=".46" className="blade-scan-edge" />
              <stop offset=".5" className="blade-scan-core" />
              <stop offset=".54" className="blade-scan-edge" />
              <stop offset="1" className="blade-scan-clear" />
            </linearGradient>
            <pattern id="blade-grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M22 0H0V22" className="blade-grid-line" />
            </pattern>
            <filter id="blade-shadow" x="-40%" y="-40%" width="180%" height="200%">
              <feDropShadow dx="0" dy="24" stdDeviation="24" className="blade-drop-shadow" />
            </filter>
            <filter id="blade-soft-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <clipPath id="blade-face-clip">
              <rect x="6" y="6" width="628" height="426" rx="13" />
            </clipPath>
            <clipPath id="blade-core-clip">
              <rect x="12" y="14" width="102" height="160" rx="4" />
            </clipPath>
          </defs>

          <g className="blade-chassis" transform="matrix(.98 -.08 .1 .94 32 105)">
            <rect
              x="2"
              y="10"
              width="638"
              height="434"
              rx="19"
              className="blade-underbody"
              filter="url(#blade-shadow)"
            />
            <path d="M18 432H622L640 416V432L622 444H18Z" className="blade-front-edge" />
            <path d="M36 437H594" pathLength={100} className="blade-edge-illumination" />
            <rect
              width="640"
              height="438"
              rx="18"
              fill="url(#blade-metal)"
              className="blade-shell"
            />
            <rect x=".75" y=".75" width="638.5" height="436.5" rx="17" className="blade-bevel" />
            <rect
              x="6"
              y="6"
              width="628"
              height="426"
              rx="13"
              fill="url(#blade-glass)"
              className="blade-face"
            />
            <rect
              x="6"
              y="6"
              width="628"
              height="426"
              fill="url(#blade-grid)"
              clipPath="url(#blade-face-clip)"
              className="blade-grid"
            />
            <g clipPath="url(#blade-face-clip)" className="blade-glare-stage">
              <rect
                x="-60"
                y="-40"
                width="760"
                height="510"
                fill="url(#blade-glare)"
                className="blade-glare"
              />
              <rect
                x="-120"
                y="-40"
                width="880"
                height="510"
                fill="url(#blade-glare-sweep)"
                className="blade-glare-sweep"
              />
            </g>
            <path d="M28 1H612" className="blade-rim-light" />

            <path d="M30 70H610M30 400H610" className="blade-rule" />
            <path d="M30 70H92M548 400H610" className="blade-rule-accent" />
            <text x="32" y="43" className="blade-label blade-label-bright">
              IMPERIO PRIVATE CORE
            </text>
            <text x="608" y="43" textAnchor="end" className="blade-label">
              ISOLATED STACK
            </text>
            <text x="32" y="58" className="blade-micro">
              PRIVATE INFRASTRUCTURE ARCHITECTURE
            </text>
            <text x="584" y="59" textAnchor="end" className="blade-live-label">
              SYSTEM READY · ZERO DATA RETENTION
            </text>
            <circle cx="601" cy="56" r="2.5" className="blade-status-light" />

            {[
              [28, 28],
              [612, 28],
              [28, 410],
              [612, 410],
            ].map(([x, y]) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} className="blade-fastener">
                <circle r="6" />
                <path d="M-2.5 0H2.5" />
              </g>
            ))}

            <path d="M198 92V376M426 92V376" className="blade-structure" />
            <path
              d="M184 92V112M184 92H204M184 376V356M184 376H204M416 92V112M416 92H396M416 376V356M416 376H396"
              className="blade-registration"
            />

            <g className="blade-elevated-plane">
              {routes.map((route) => {
                const routeActive = isRouteActive(route.id);
                const routeCascade = isRouteCascade(route.id);
                const routeMuted = isRouteMuted(route.id);
                return (
                  <g
                    key={route.id}
                    className="blade-route"
                    data-channel={route.id}
                    data-active={routeActive}
                    data-cascade={routeCascade}
                    data-muted={routeMuted}
                  >
                    <path d={route.d} className="blade-trace-bed" />
                    <path d={route.d} pathLength={100} className="blade-trace" />
                    <path d={route.d} pathLength={100} className="blade-trace-charge" />
                    <path d={route.d} pathLength={100} className="blade-packet" />
                    <path d={route.d} pathLength={100} className="blade-packet-head" />
                    <path
                      d={route.d}
                      className="blade-trace-hit"
                      onPointerEnter={(event) => inspect(route.id, event.pointerType)}
                      onPointerLeave={() => setHovered(null)}
                      onClick={() => choose(route.id)}
                    />
                  </g>
                );
              })}

              {modules.map((module) => {
                const width =
                  module.id === "dispatch" ? 126 : module.id === "reasoning" ? 160 : 140;
                const height = module.id === "dispatch" ? 54 : 82;
                const isModuleActive =
                  active === module.id || (active === "core" && module.id === "dispatch");
                const isModuleCascade =
                  active === null &&
                  (cascadeActive === module.id ||
                    (cascadeActive === "core" && module.id === "dispatch"));
                const isModuleMuted = active !== null && !isModuleActive;
                return (
                  <g
                    key={module.id}
                    transform={`translate(${module.x} ${module.y})`}
                    className="blade-module"
                    data-channel={module.id}
                    data-active={isModuleActive}
                    data-cascade={isModuleCascade}
                    data-muted={isModuleMuted}
                    role="tab"
                    tabIndex={0}
                    aria-selected={selected === module.id}
                    aria-label={`Inspect ${module.code}`}
                    onPointerEnter={(event) => inspect(module.id, event.pointerType)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setFocused(module.id)}
                    onBlur={() => setFocused(null)}
                    onClick={() => choose(module.id)}
                    onKeyDown={(event) => keyChoose(event, module.id)}
                  >
                    <rect width={width} height={height} rx="5" className="blade-module-body" />
                    <rect
                      width={width}
                      height={height}
                      rx="5"
                      className="blade-charge"
                      aria-hidden="true"
                    />
                    <path d={`M1 18H${width - 1}`} className="blade-module-rule" />
                    <rect
                      x="1"
                      y="1"
                      width="3"
                      height={height - 2}
                      rx="1"
                      className="blade-module-rail"
                    />
                    <text x="13" y="13" className="blade-micro">
                      {module.code}
                    </text>
                    <text x="13" y={height - 28} className="blade-module-label">
                      {channels[module.id].label}
                    </text>
                    <text x="13" y={height - 12} className="blade-micro">
                      {module.detail}
                    </text>
                    <circle
                      cx={width - 14}
                      cy={height - 15}
                      r="2.5"
                      className="blade-module-light"
                    />
                  </g>
                );
              })}

              <g
                transform="translate(238 274)"
                className="blade-module"
                data-channel="execute"
                data-active={active === "execute" || active === "data"}
                data-cascade={
                  active === null && (cascadeActive === "execute" || cascadeActive === "data")
                }
                data-muted={active !== null && active !== "execute" && active !== "data"}
                role="tab"
                tabIndex={0}
                aria-selected={selected === "execute"}
                aria-label="Inspect 04 / RISK GATE payout approval check"
                onPointerEnter={(event) => inspect("execute", event.pointerType)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setFocused("execute")}
                onBlur={() => setFocused(null)}
                onClick={() => choose("execute")}
                onKeyDown={(event) => keyChoose(event, "execute")}
              >
                <rect width="160" height="82" rx="5" className="blade-module-body" />
                <rect width="160" height="82" rx="5" className="blade-charge" aria-hidden="true" />
                <path d="M1 18H159" className="blade-module-rule" />
                <rect x="1" y="1" width="3" height="80" rx="1" className="blade-module-rail" />
                <text x="13" y="13" className="blade-micro">
                  04 / RISK GATE
                </text>
                <text x="13" y="54" className="blade-module-label">
                  RISK GATE
                </text>
                <text x="13" y="70" className="blade-micro">
                  HUMAN SIGN-OFF
                </text>
                <circle cx="146" cy="67" r="2.5" className="blade-module-light" />
              </g>

              <g className="blade-core-float">
                <g
                  transform="translate(474 126)"
                  className="blade-core"
                  data-active={active !== null}
                  data-selected={active === "core"}
                  data-cascade={
                    active === null && (cascadeActive === "core" || cascadeActive === "execute")
                  }
                  role="button"
                  tabIndex={0}
                  aria-pressed={selected === "core"}
                  aria-label="Inspect Core 01 orchestration hub"
                  onPointerEnter={(event) => inspect("core", event.pointerType)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setFocused("core")}
                  onBlur={() => setFocused(null)}
                  onClick={() => choose("core")}
                  onKeyDown={(event) => keyChoose(event, "core")}
                >
                  <rect width="126" height="190" rx="7" className="blade-core-well" />
                  <rect x="12" y="14" width="102" height="160" rx="4" className="blade-core-chip" />
                  <rect
                    x="12"
                    y="14"
                    width="102"
                    height="160"
                    rx="4"
                    className="blade-core-corona"
                    aria-hidden="true"
                  />
                  <path
                    d="M0 42H12M0 66H12M0 90H12M0 114H12M0 138H12M114 42H126M114 66H126M114 90H126M114 114H126M114 138H126"
                    className="blade-core-pins"
                  />
                  <path
                    d="M0 42H12M0 66H12M0 90H12M0 114H12M0 138H12M114 42H126M114 66H126M114 90H126M114 114H126M114 138H126"
                    className="blade-core-pins-active"
                  />
                  <path d="M25 40H101M25 148H101" className="blade-core-rule" />
                  <text x="63" y="31" textAnchor="middle" className="blade-micro">
                    ORCHESTRATION
                  </text>
                  <text x="63" y="105" textAnchor="middle" className="blade-core-mark">
                    I<tspan>.</tspan>
                  </text>
                  <text x="63" y="128" textAnchor="middle" className="blade-label">
                    CORE / 01
                  </text>
                  <rect x="25" y="137" width="76" height="2" className="blade-core-meter" />
                  <rect x="25" y="137" width="51" height="2" className="blade-core-meter-active" />
                  <g clipPath="url(#blade-core-clip)" aria-hidden="true">
                    <rect
                      x="12"
                      y="-30"
                      width="102"
                      height="60"
                      fill="url(#blade-scan-grad)"
                      className="blade-scan"
                    />
                  </g>
                </g>
              </g>
            </g>

            <text x="32" y="420" className="blade-label blade-label-bright">
              <tspan className="blade-live-label">{readout.state} · </tspan>
              <tspan>{readout.telemetry}</tspan>
            </text>
            <circle cx="609" cy="416" r="3" className="blade-status-light" />
          </g>
        </svg>
      </div>
      <div className="sr-only" aria-live="polite">
        <span className="engine-readout-index">{readout.label}</span>
        <span>{readout.telemetry}</span>
      </div>
    </div>
  );
}
