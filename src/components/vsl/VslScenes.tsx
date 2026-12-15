import type { CSSProperties } from "react";
import { BrandMark } from "@/components/BrandMark";

const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(t)));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const windowProgress = (ms: number, start: number, duration: number) =>
  clamp01((ms - start) / duration);

const APPLE_DISPLAY_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif';
const APPLE_UI_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", system-ui, sans-serif';
const APPLE_MONO_FONT = '"SF Mono", ui-monospace, "Geist Mono", "JetBrains Mono", monospace';

const keynoteMetallicText: CSSProperties = {
  fontFamily: APPLE_DISPLAY_FONT,
  backgroundImage: "linear-gradient(180deg, #FFFFFF 18%, #C2C2CA 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const fadeOutEnvelope = (ms: number, totalMs: number, fadeDuration = 540) => {
  if (ms < totalMs - fadeDuration) return 1;
  return clamp01((totalMs - ms) / fadeDuration);
};

/* ---------- Scene 1 (0s - 6s): Apple Keynote Studio Opening ---------- */
export function SceneQuietAuthority({ sceneTimeMs }: { sceneTimeMs: number }) {
  const line1 = easeOutExpo(windowProgress(sceneTimeMs, 80, 1100));
  const line1Opacity = 0.48 + 0.52 * line1;
  const line2 = easeOutExpo(windowProgress(sceneTimeMs, 1250, 1200));
  const keyLightPan = clamp01(sceneTimeMs / 6000);
  const cameraDolly = 0.99 + keyLightPan * 0.02;
  const sceneOpacity = fadeOutEnvelope(sceneTimeMs, 6000, 620);

  return (
    <div
      className="relative flex size-full flex-col items-center justify-center bg-[#000000] px-24"
      style={{ opacity: sceneOpacity, fontFamily: APPLE_UI_FONT }}
    >
      {/* Moving studio overhead key-light falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 h-[740px] w-[1440px] -translate-y-1/2"
        style={{
          left: `${47 + keyLightPan * 6}%`,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.055) 0%, rgba(255,85,0,0.022) 45%, transparent 72%)",
          opacity: Math.max(0.55, line1),
        }}
      />

      <div
        className="relative text-center"
        style={{ transform: `scale(${cameraDolly})`, transformOrigin: "center center" }}
      >
        <div
          className="text-[92px] font-semibold tracking-[-0.034em] leading-[1.03]"
          style={{
            ...keynoteMetallicText,
            opacity: line1Opacity,
            transform: `translate3d(0, ${(1 - line1) * 18}px, 0)`,
            filter: `blur(${(1 - line1) * 4}px)`,
          }}
        >
          Every prop firm scales volume.
        </div>
        <div
          className="mt-4 text-[92px] font-semibold tracking-[-0.034em] leading-[1.03] text-[#86868B]"
          style={{
            fontFamily: APPLE_DISPLAY_FONT,
            opacity: line2,
            transform: `translate3d(0, ${(1 - line2) * 24}px, 0)`,
            filter: `blur(${(1 - line2) * 8}px)`,
          }}
        >
          Few scale infrastructure.
        </div>
      </div>
    </div>
  );
}

/* ---------- Scene 2 (6s - 13s): Brushed Anodized Titanium Plate ---------- */
const bottlenecks = [
  {
    code: "01",
    scope: "MT5 & TRADELOCKER",
    metric: "1,420",
    title: "Payout Log Audits Queued",
    detail: "Manual ticket correlation across multi-account withdrawals",
    at: 420,
  },
  {
    code: "02",
    scope: "EXECUTION INTEGRITY",
    metric: "3-NODE",
    title: "Shared IP & Tick-Scalping",
    detail: "Copy-trading clusters and latency arbitrage in order flow",
    at: 1520,
  },
  {
    code: "03",
    scope: "NFP & CPI VOLATILITY",
    metric: "4,800+",
    title: "Concurrent Ticket Bursts",
    detail: "Challenge rulebook and KYC requests hitting desks at once",
    at: 2620,
  },
] as const;

export function SceneBottleneck({ sceneTimeMs }: { sceneTimeMs: number }) {
  const headerP = easeOutExpo(windowProgress(sceneTimeMs, 100, 900));
  const slabIn = easeOutExpo(windowProgress(sceneTimeMs, 240, 1000));
  const sheenPos = clamp01((sceneTimeMs - 400) / 5200);
  const sceneOpacity = fadeOutEnvelope(sceneTimeMs, 7000, 580);

  return (
    <div
      className="relative flex size-full flex-col items-center justify-center bg-[#000000] px-24"
      style={{ opacity: sceneOpacity, fontFamily: APPLE_UI_FONT }}
    >
      {/* Subtle overhead ambient key-light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[660px] w-[1400px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(255,255,255,0.035) 0%, transparent 68%)",
        }}
      />

      <div className="relative w-full max-w-[1440px]">
        <div
          className="mb-12 text-center"
          style={{
            opacity: headerP,
            transform: `translate3d(0, ${(1 - headerP) * 18}px, 0)`,
          }}
        >
          <div
            className="text-[15px] font-medium tracking-[0.2em] uppercase text-[#86868B]"
            style={{ fontFamily: APPLE_MONO_FONT }}
          >
            Operational Bottlenecks
          </div>
          <div
            className="mt-3 text-[64px] font-semibold tracking-[-0.032em] leading-[1.04]"
            style={keynoteMetallicText}
          >
            Where human desks slow down.
          </div>
        </div>

        {/* Sculpted Anodized Black Titanium Slab */}
        <div
          className="relative grid grid-cols-3 overflow-hidden rounded-[28px] border border-white/[0.14]"
          style={{
            background:
              "linear-gradient(175deg, rgba(28,28,32,0.92) 0%, rgba(12,12,14,0.97) 58%, rgba(7,7,9,0.99) 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(255,255,255,0.04), 0 40px 100px rgba(0,0,0,0.9)",
            opacity: slabIn,
            transform: `translate3d(0, ${(1 - slabIn) * 20}px, 0) scale(${0.985 + slabIn * 0.015})`,
          }}
        >
          {/* Traveling Apple studio specular glass reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-[420px] -skew-x-12"
            style={{
              left: `${sheenPos * 140 - 30}%`,
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.045) 50%, transparent)",
            }}
          />

          {bottlenecks.map((item, idx) => {
            const p = easeOutExpo(windowProgress(sceneTimeMs, item.at, 950));
            const warmLine = easeOutCubic(windowProgress(sceneTimeMs, item.at + 220, 900));
            return (
              <div
                key={item.code}
                className="relative flex flex-col justify-between px-12 py-12"
                style={{
                  opacity: p,
                  transform: `translate3d(0, ${(1 - p) * 18}px, 0)`,
                }}
              >
                {/* Vertical gradient titanium crevice divider */}
                {idx > 0 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-10 left-0 top-10 w-px"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent, rgba(255,255,255,0.12) 30%, rgba(255,255,255,0.12) 70%, transparent)",
                    }}
                  />
                )}

                <div className="flex items-center justify-between">
                  <span
                    className="text-[14px] font-medium tracking-[0.16em] uppercase text-[#86868B]"
                    style={{ fontFamily: APPLE_MONO_FONT }}
                  >
                    {item.scope}
                  </span>
                  <span
                    className="text-[14px] font-medium tracking-[0.12em] text-white/35 tabular-nums"
                    style={{ fontFamily: APPLE_MONO_FONT }}
                  >
                    {item.code}
                  </span>
                </div>

                <div className="my-10">
                  <div
                    className="text-[84px] font-semibold tracking-[-0.04em] leading-none tabular-nums"
                    style={keynoteMetallicText}
                  >
                    {item.metric}
                  </div>
                  {/* Subtle hairline precision underline */}
                  <div className="mt-5 h-px w-full bg-white/[0.07]">
                    <div
                      className="h-full bg-[#FF5500]"
                      style={{ width: `${warmLine * 32}%`, opacity: 0.9 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="text-[28px] font-semibold tracking-[-0.022em] text-white">
                    {item.title}
                  </div>
                  <div className="mt-2.5 text-[20px] font-normal leading-[1.38] tracking-[-0.01em] text-[#86868B]">
                    {item.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div
          className="mt-6 text-center text-[13px] font-medium tracking-[0.18em] uppercase text-white/35"
          style={{ fontFamily: APPLE_MONO_FONT, opacity: slabIn }}
        >
          Illustrative queue metrics
        </div>
      </div>
    </div>
  );
}

/* ---------- Scene 3 (13s - 20s): Apple-Silicon M-Series Core Die ---------- */
const leftInputs = [
  { tag: "FEED 01", label: "MT5 Manager", y: 112 },
  { tag: "FEED 02", label: "TradeLocker", y: 230 },
  { tag: "FEED 03", label: "Discord & Intercom", y: 348 },
] as const;

const rightOutputs = [
  { tag: "TARGET 01", label: "Client-Owned Cloud", y: 112 },
  { tag: "TARGET 02", label: "Zero External Training", y: 230 },
  { tag: "TARGET 03", label: "Risk Lead Queue", y: 348 },
] as const;

export function SceneCoreEngine({ sceneTimeMs }: { sceneTimeMs: number }) {
  const coreIn = easeOutExpo(windowProgress(sceneTimeMs, 140, 1200));
  const linesIn = easeOutCubic(windowProgress(sceneTimeMs, 750, 1300));
  const outIn = easeOutExpo(windowProgress(sceneTimeMs, 2100, 1250));
  const glassSheen = clamp01((sceneTimeMs - 500) / 4800);
  const sceneOpacity = fadeOutEnvelope(sceneTimeMs, 7000, 580);
  const pulseCycle = (sceneTimeMs % 2400) / 2400;

  return (
    <div
      className="relative flex size-full flex-col items-center justify-center bg-[#000000]"
      style={{ opacity: sceneOpacity, fontFamily: APPLE_UI_FONT }}
    >
      {/* Volumetric silicon die studio halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,85,0,0.12) 0%, rgba(255,255,255,0.03) 36%, transparent 70%)",
          opacity: coreIn,
        }}
      />

      <div className="relative flex h-[460px] w-[1580px] items-center justify-between">
        {/* Left Un-Boxed Protocol Rail */}
        <div
          className="relative z-10 h-full w-[355px]"
          style={{
            opacity: linesIn,
            transform: `translate3d(${(1 - linesIn) * -28}px, 0, 0)`,
          }}
        >
          {leftInputs.map((item) => (
            <div
              key={item.tag}
              className="absolute left-0 right-0 -translate-y-full border-b border-white/[0.16] pb-3.5"
              style={{ top: `${item.y}px` }}
            >
              <div
                className="text-[13px] font-medium tracking-[0.18em] uppercase text-[#86868B]"
                style={{ fontFamily: APPLE_MONO_FONT }}
              >
                {item.tag}
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[26px] font-semibold tracking-[-0.02em] text-white">
                  {item.label}
                </span>
                <span className="size-1.5 bg-[#FF5500]" />
              </div>
            </div>
          ))}
        </div>

        {/* 45-Degree Chamfered PCB Bus Traces with Optical Photon Flow */}
        <svg
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
          viewBox="0 0 1580 460"
          aria-hidden="true"
        >
          {[112, 230, 348].map((y, idx) => {
            const diePinY = idx === 0 ? 194 : idx === 1 ? 230 : 266;
            const leftTrace =
              idx === 1
                ? "M 355 230 L 606 230"
                : `M 355 ${y} L 465 ${y} L 547 ${diePinY} L 606 ${diePinY}`;
            const rightTrace =
              idx === 1
                ? "M 974 230 L 1225 230"
                : `M 974 ${diePinY} L 1033 ${diePinY} L 1115 ${y} L 1225 ${y}`;

            return (
              <g key={y}>
                <path
                  d={leftTrace}
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.25"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset={(1 - linesIn) * 100}
                />
                {/* Soft amber outer trail + crisp white core head */}
                <path
                  d={leftTrace}
                  fill="none"
                  stroke="rgba(255,85,0,0.55)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="10 90"
                  strokeDashoffset={100 - ((pulseCycle * 124 + idx * 26) % 110)}
                  opacity={linesIn}
                />
                <path
                  d={leftTrace}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="3.5 96.5"
                  strokeDashoffset={100 - ((pulseCycle * 124 + idx * 26 + 3.2) % 110)}
                  opacity={linesIn}
                />

                <path
                  d={rightTrace}
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.25"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset={(1 - outIn) * 100}
                />
                <path
                  d={rightTrace}
                  fill="none"
                  stroke="rgba(255,85,0,0.55)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="10 90"
                  strokeDashoffset={100 - ((pulseCycle * 124 + idx * 26 + 48) % 110)}
                  opacity={outIn}
                />
                <path
                  d={rightTrace}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="3.5 96.5"
                  strokeDashoffset={100 - ((pulseCycle * 124 + idx * 26 + 51.2) % 110)}
                  opacity={outIn}
                />
              </g>
            );
          })}
        </svg>

        {/* Center Machined Dark Ceramic Core Die with Diagonal Sapphire Reflection */}
        <div
          className="relative z-10 flex size-[368px] flex-col items-center justify-center overflow-hidden rounded-[34px] border border-white/22"
          style={{
            background:
              "linear-gradient(155deg, rgba(44,44,50,0.98) 0%, rgba(16,16,19,0.99) 55%, rgba(6,6,8,1) 100%)",
            boxShadow:
              "inset 0 1.5px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(0,0,0,0.9), 0 40px 100px rgba(0,0,0,0.92)",
            opacity: coreIn,
            transform: `scale(${0.92 + coreIn * 0.08})`,
          }}
        >
          {/* Moving sapphire glass key-light sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 bottom-0 w-44 -skew-x-12"
            style={{
              left: `${glassSheen * 170 - 45}%`,
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.085) 50%, transparent)",
            }}
          />

          <div className="pointer-events-none absolute inset-3 rounded-[24px] border border-white/[0.08]" />
          <div className="pointer-events-none absolute inset-6 rounded-[18px] border border-white/[0.045]" />

          {/* Left & Right Silicon Pin Contact Pads (aligned to world y=194, 230, 266) */}
          {[145, 181, 217].map((topPx) => (
            <div key={topPx}>
              <span
                className="pointer-events-none absolute -left-[3px] h-[6px] w-[5px] bg-white/45"
                style={{ top: `${topPx}px` }}
              />
              <span
                className="pointer-events-none absolute -right-[3px] h-[6px] w-[5px] bg-white/45"
                style={{ top: `${topPx}px` }}
              />
            </div>
          ))}

          <span
            className="relative text-[12px] font-medium tracking-[0.24em] uppercase text-[#86868B]"
            style={{ fontFamily: APPLE_MONO_FONT }}
          >
            ISOLATED VPC
          </span>

          <BrandMark className="relative mt-6 h-[56px] w-[65px]" />

          <div
            className="relative mt-4 font-['Funnel_Display'] text-[52px] font-semibold tracking-[-0.03em] leading-none"
            style={{
              backgroundImage: "linear-gradient(180deg, #FFFFFF 20%, #C6C6CE 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            imperio
            <span className="text-[#FF5500]" style={{ WebkitTextFillColor: "#FF5500" }}>
              .
            </span>
          </div>

          <span
            className="relative mt-5 text-[12px] font-medium tracking-[0.24em] uppercase text-[#FF6B2B]"
            style={{ fontFamily: APPLE_MONO_FONT }}
          >
            CORE ENGINE
          </span>
        </div>

        {/* Right Un-Boxed Output Rail */}
        <div
          className="relative z-10 h-full w-[355px]"
          style={{
            opacity: outIn,
            transform: `translate3d(${(1 - outIn) * 28}px, 0, 0)`,
          }}
        >
          {rightOutputs.map((item) => (
            <div
              key={item.tag}
              className="absolute left-0 right-0 -translate-y-full border-b border-white/[0.16] pb-3.5 text-right"
              style={{ top: `${item.y}px` }}
            >
              <div
                className="text-[13px] font-medium tracking-[0.18em] uppercase text-[#86868B]"
                style={{ fontFamily: APPLE_MONO_FONT }}
              >
                {item.tag}
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="size-1.5 bg-white/65" />
                <span className="text-[26px] font-semibold tracking-[-0.02em] text-white">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Scene 4 (20s - 28s): Frosted Titanium Withdrawal Inspection Plate ---------- */
export function SceneRiskGate({ sceneTimeMs }: { sceneTimeMs: number }) {
  const sheetIn = easeOutExpo(windowProgress(sceneTimeMs, 100, 1000));
  const row1 = easeOutExpo(windowProgress(sceneTimeMs, 850, 750));
  const row2 = easeOutExpo(windowProgress(sceneTimeMs, 2100, 800));
  const row3 = easeOutExpo(windowProgress(sceneTimeMs, 3300, 800));
  const gateLock = easeOutExpo(windowProgress(sceneTimeMs, 4600, 900));
  const sceneOpacity = fadeOutEnvelope(sceneTimeMs, 8000, 580);

  return (
    <div
      className="relative flex size-full flex-col items-center justify-center bg-[#000000] px-24"
      style={{ opacity: sceneOpacity, fontFamily: APPLE_UI_FONT }}
    >
      {/* Subtle warm radial depth behind sheet when locked */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[1240px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(255,85,0,0.11) 0%, transparent 65%)",
          opacity: gateLock,
        }}
      />

      <div
        className="relative w-full max-w-[1120px] overflow-hidden rounded-[28px] border border-white/[0.16]"
        style={{
          background:
            "linear-gradient(175deg, rgba(28,28,32,0.94) 0%, rgba(12,12,14,0.98) 60%, rgba(7,7,9,0.99) 100%)",
          boxShadow:
            gateLock > 0.2
              ? `inset 0 1px 0 rgba(255,255,255,0.2), 0 40px 100px rgba(0,0,0,0.9), 0 0 70px -24px rgba(255,85,0,${0.25 * gateLock})`
              : "inset 0 1px 0 rgba(255,255,255,0.2), 0 40px 100px rgba(0,0,0,0.9)",
          opacity: sheetIn,
          transform: `translate3d(0, ${(1 - sheetIn) * 26}px, 0) scale(${0.975 + sheetIn * 0.025})`,
        }}
      >
        <div className="flex items-center justify-between border-b border-white/[0.1] px-12 py-5.5">
          <span
            className="text-[14px] font-medium tracking-[0.16em] uppercase text-[#86868B]"
            style={{ fontFamily: APPLE_MONO_FONT }}
          >
            WITHDRAWAL AUDIT · MT5 #994182
          </span>
          <span
            className="text-[14px] font-medium tracking-[0.14em] uppercase text-white/65 tabular-nums"
            style={{ fontFamily: APPLE_MONO_FONT }}
          >
            ILLUSTRATIVE CHECK · REQ #8492 · 1.4S
          </span>
        </div>

        <div className="flex items-end justify-between px-12 py-9">
          <div>
            <div
              className="text-[14px] font-medium tracking-[0.14em] uppercase text-[#86868B]"
              style={{ fontFamily: APPLE_MONO_FONT }}
            >
              Requested Payout Settlement
            </div>
            <div
              className="mt-2.5 text-[74px] font-semibold tracking-[-0.038em] leading-none tabular-nums"
              style={keynoteMetallicText}
            >
              $48,000.00
            </div>
          </div>
          <div
            className="text-[14px] font-medium tracking-[0.14em] uppercase text-[#86868B]"
            style={{ fontFamily: APPLE_MONO_FONT }}
          >
            PRE-DISBURSEMENT GATE
          </div>
        </div>

        <div className="px-12 pb-6">
          <div
            className="flex items-center justify-between border-t border-white/[0.09] py-5.5"
            style={{ opacity: row1, transform: `translate3d(0, ${(1 - row1) * 10}px, 0)` }}
          >
            <span className="text-[25px] font-medium tracking-[-0.018em] text-white">
              Drawdown &amp; Consistency Rules
            </span>
            <span
              className="text-[15px] font-medium tracking-[0.12em] uppercase text-[#30D158] tabular-nums"
              style={{ fontFamily: APPLE_MONO_FONT }}
            >
              3.1% MAX DD · PASS
            </span>
          </div>

          <div
            className="flex items-center justify-between border-t border-white/[0.09] py-5.5"
            style={{ opacity: row2, transform: `translate3d(0, ${(1 - row2) * 10}px, 0)` }}
          >
            <span className="text-[25px] font-medium tracking-[-0.018em] text-white">
              IP Subnet Correlation
            </span>
            <span
              className="text-[15px] font-medium tracking-[0.12em] uppercase text-[#FF6B2B] tabular-nums"
              style={{ fontFamily: APPLE_MONO_FONT }}
            >
              185.220.X · 3 ACCOUNTS
            </span>
          </div>

          <div
            className="flex items-center justify-between border-t border-white/[0.09] py-5.5"
            style={{ opacity: row3, transform: `translate3d(0, ${(1 - row3) * 10}px, 0)` }}
          >
            <span className="text-[25px] font-medium tracking-[-0.018em] text-white">
              14s News Tick-Scalp Delta
            </span>
            <span
              className="text-[15px] font-medium tracking-[0.12em] uppercase text-[#FF6B2B] tabular-nums"
              style={{ fontFamily: APPLE_MONO_FONT }}
            >
              EVENT ENTRY · +$11,420
            </span>
          </div>
        </div>

        <div
          className="flex items-center justify-between border-t border-[#FF5500]/35 bg-[#FF5500]/[0.1] px-12 py-6"
          style={{
            opacity: gateLock,
            transform: `translate3d(0, ${(1 - gateLock) * 14}px, 0)`,
          }}
        >
          <div className="flex items-center gap-3.5">
            <span className="size-2.5 rounded-[2px] bg-[#FF5500]" />
            <span
              className="text-[17px] font-medium tracking-[0.15em] uppercase text-[#FF6B2B]"
              style={{ fontFamily: APPLE_MONO_FONT }}
            >
              PAUSED FOR RISK LEAD SIGN-OFF
            </span>
          </div>
          <span className="text-[18px] font-medium tracking-[-0.012em] text-white/85">
            Zero unauthorized payouts leave your desk.
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Scene 5 (28s - 35s): Apple Keynote Benchmark Numbers ---------- */
export function SceneProof({ sceneTimeMs }: { sceneTimeMs: number }) {
  const showFirst = sceneTimeMs < 3500;
  const p1 = easeOutExpo(windowProgress(sceneTimeMs, 100, 1000));
  const out1 = showFirst ? fadeOutEnvelope(sceneTimeMs, 3500, 420) : 0;

  const t2 = Math.max(0, sceneTimeMs - 3500);
  const p2 = easeOutExpo(windowProgress(t2, 80, 1000));
  const out2 = !showFirst ? fadeOutEnvelope(t2, 3500, 500) : 0;

  const latencyValue = (14.2 - 12.4 * p1).toFixed(1);
  const resolvedValue = Math.round(p2 * 80);

  return (
    <div
      className="relative flex size-full items-center justify-center bg-[#000000] px-24 text-center"
      style={{ fontFamily: APPLE_UI_FONT }}
    >
      {/* Subtle optical glow breathing behind numbers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,85,0,0.085) 0%, rgba(255,255,255,0.025) 40%, transparent 72%)",
          opacity: showFirst ? p1 * out1 : p2 * out2,
        }}
      />

      {showFirst ? (
        <div
          className="relative"
          style={{
            opacity: p1 * out1,
            transform: `scale(${0.955 + p1 * 0.045})`,
          }}
        >
          <div
            className="text-[196px] font-semibold tracking-[-0.048em] leading-[0.95] tabular-nums"
            style={keynoteMetallicText}
          >
            <span className="text-[#FF5500]" style={{ WebkitTextFillColor: "#FF5500" }}>
              &lt;
            </span>{" "}
            {latencyValue}s
          </div>
          <div className="mt-7 text-[42px] font-normal tracking-[-0.022em] text-[#86868B]">
            Automated Payout Risk Gate
          </div>
          <div
            className="mt-4 text-[15px] font-medium tracking-[0.2em] uppercase text-white/40"
            style={{ fontFamily: APPLE_MONO_FONT }}
          >
            ILLUSTRATIVE BENCHMARK · PRE-AUDIT LATENCY
          </div>
        </div>
      ) : (
        <div
          className="relative"
          style={{
            opacity: p2 * out2,
            transform: `scale(${0.955 + p2 * 0.045})`,
          }}
        >
          <div
            className="text-[204px] font-semibold tracking-[-0.048em] leading-[0.95] tabular-nums"
            style={keynoteMetallicText}
          >
            {resolvedValue}
            <span className="text-[#FF5500]" style={{ WebkitTextFillColor: "#FF5500" }}>
              %
            </span>
          </div>
          <div className="mt-7 text-[42px] font-normal tracking-[-0.022em] text-[#86868B]">
            Discord &amp; Intercom Tickets Resolved
          </div>
          <div
            className="mt-4 text-[15px] font-medium tracking-[0.2em] uppercase text-white/40"
            style={{ fontFamily: APPLE_MONO_FONT }}
          >
            ILLUSTRATIVE BENCHMARK · RULEBOOK ROUTING
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Scene 6 (35s - 38s): Anodized Secure Enclave Promise ---------- */
export function SceneSecurityPromise({ sceneTimeMs }: { sceneTimeMs: number }) {
  const lockDraw = easeOutExpo(windowProgress(sceneTimeMs, 100, 950));
  const textIn = easeOutExpo(windowProgress(sceneTimeMs, 350, 950));
  const sceneOpacity = fadeOutEnvelope(sceneTimeMs, 3000, 480);

  return (
    <div
      className="relative flex size-full flex-col items-center justify-center bg-[#000000] px-24 text-center"
      style={{ opacity: sceneOpacity, fontFamily: APPLE_UI_FONT }}
    >
      {/* Brushed Titanium Enclave Medallion */}
      <div
        className="mb-11 flex size-24 items-center justify-center rounded-full border border-white/[0.16]"
        style={{
          background: "linear-gradient(155deg, rgba(36,36,40,0.95) 0%, rgba(14,14,17,0.98) 100%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2), 0 24px 60px rgba(0,0,0,0.9)",
          opacity: lockDraw,
          transform: `scale(${0.9 + lockDraw * 0.1})`,
        }}
      >
        <svg viewBox="0 0 24 24" className="size-9" fill="none" strokeWidth="1.6">
          <defs>
            <linearGradient id="vsl-lock-steel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#B8B8C2" />
            </linearGradient>
          </defs>
          <rect
            x="5"
            y="10.5"
            width="14"
            height="9.5"
            rx="2"
            stroke="url(#vsl-lock-steel)"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={(1 - lockDraw) * 100}
          />
          <path
            d="M8.5 10.5V7.75a3.5 3.5 0 0 1 7 0v2.75"
            stroke="url(#vsl-lock-steel)"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={(1 - lockDraw) * 100}
          />
          <circle cx="12" cy="15.25" r="1.35" fill="#FF5500" opacity={lockDraw} />
        </svg>
      </div>

      <div
        className="text-[82px] font-semibold tracking-[-0.034em] leading-[1.04]"
        style={{
          ...keynoteMetallicText,
          opacity: textIn,
          transform: `translate3d(0, ${(1 - textIn) * 20}px, 0)`,
        }}
      >
        100% Client-Owned Servers.
      </div>
      <div
        className="mt-4 text-[82px] font-semibold tracking-[-0.034em] leading-[1.04] text-[#86868B]"
        style={{
          fontFamily: APPLE_DISPLAY_FONT,
          opacity: textIn,
          transform: `translate3d(0, ${(1 - textIn) * 24}px, 0)`,
        }}
      >
        Zero Data Retention.
      </div>
    </div>
  );
}

/* ---------- Scene 7 (38s - 42s): Exact Proportional Studio Sign-Off ---------- */
export function SceneSignOff({ sceneTimeMs }: { sceneTimeMs: number }) {
  const reveal = easeOutExpo(windowProgress(sceneTimeMs, 150, 1150));
  const subReveal = easeOutExpo(windowProgress(sceneTimeMs, 680, 950));
  const loopFadeOut = fadeOutEnvelope(sceneTimeMs, 4000, 650);

  return (
    <div
      className="relative flex size-full flex-col items-center justify-center bg-[#000000] text-center"
      style={{ opacity: loopFadeOut, fontFamily: APPLE_UI_FONT }}
    >
      <div
        className="flex items-center gap-7"
        style={{
          opacity: reveal,
          transform: `scale(${0.965 + reveal * 0.035})`,
          filter: `blur(${(1 - reveal) * 5}px)`,
        }}
      >
        <BrandMark className="h-[104px] w-[122px]" />
        <span
          className="font-['Funnel_Display'] text-[88px] font-semibold tracking-[-0.03em] leading-none"
          style={{
            backgroundImage: "linear-gradient(180deg, #FFFFFF 22%, #C6C6CE 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          imperio
          <span className="text-[#FF5500]" style={{ WebkitTextFillColor: "#FF5500" }}>
            .
          </span>
        </span>
      </div>

      <div
        className="mt-8 text-[20px] font-normal tracking-[0.16em] uppercase text-[#86868B]"
        style={{
          fontFamily: APPLE_MONO_FONT,
          opacity: subReveal,
          transform: `translate3d(0, ${(1 - subReveal) * 10}px, 0)`,
        }}
      >
        imperioautomation.com
      </div>
    </div>
  );
}
