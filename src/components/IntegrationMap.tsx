import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { IntegrationToolIcon } from "@/components/IntegrationToolIcon";

const tools = [
  "Slack",
  "Discord",
  "Intercom",
  "Stripe",
  "HubSpot",
  "MT5",
  "cTrader",
  "TradeLocker",
  "Sumsub",
  "MT4",
  "n8n",
  "Postgres",
];
const outcomes = [
  "Risk-desk escalation",
  "24/7 trader support",
  "Rulebook ticket triage",
  "Checkout & payout sync",
  "Challenge recovery",
  "Account & drawdown sync",
  "Rule verification",
  "Execution state sync",
  "KYC & IB verification",
  "Legacy trade ingestion",
  "Deterministic routing",
  "Isolated audit ledger",
];
// trading platforms on the left, comms, payments and data on the right
const left = [5, 9, 6, 7, 8, 3];
const right = [1, 2, 0, 4, 10, 11];

/** One private core, every system wired into it: a printed schematic, live routes in heat ink. */
export function IntegrationMap() {
  const host = useRef<HTMLElement>(null);
  const [auto, setAuto] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const active = pick ?? auto;

  useEffect(() => {
    const el = host.current;
    if (!el || pick !== null || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e?.isIntersecting)
        timer = window.setInterval(() => setAuto((v) => (v + 1) % tools.length), 1800);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [pick]);

  const row = (i: number) => (
    <li key={tools[i]}>
      <button
        type="button"
        className="sw-int-row"
        data-on={active === i || undefined}
        aria-pressed={active === i}
        onMouseEnter={() => setPick(i)}
        onFocus={() => setPick(i)}
        onClick={() => setPick((cur) => (cur === i ? null : i))}
        onMouseLeave={() => setPick(null)}
        onBlur={() => setPick(null)}
      >
        <span className="sw-int-icon">
          <IntegrationToolIcon index={i} />
        </span>
        <span className="sw-int-name">{tools[i]}</span>
        <span className="sw-int-out">{outcomes[i]}</span>
      </button>
    </li>
  );

  // wiring: each row's inner edge steps across to the core (viewBox 1000 x 600)
  const wire = (side: "l" | "r", slot: number) => {
    const y = 50 + slot * 100;
    const coreY = 210 + slot * 36;
    return side === "l" ? `M300 ${y} H330 V${coreY} H380` : `M700 ${y} H670 V${coreY} H620`;
  };

  return (
    <section ref={host} id="integrations" className="ink sw-int text-foreground">
      <div className="sw-int-wrap">
        <div className="sw-shead">
          <p className="eyebrow">Integrations</p>
          <h2>One private core. Your whole stack.</h2>
          <p>
            We connect your prop dashboard, CRM, payment rails, and broker feeds inside one isolated
            layer.
          </p>
        </div>

        <div className="sw-int-stage">
          <svg
            className="sw-int-wires"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[
              ...left.map((i, s) => ["l", i, s] as const),
              ...right.map((i, s) => ["r", i, s] as const),
            ].map(([side, i, s]) => (
              <g key={`${side}${i}`} data-on={active === i || undefined}>
                <path id={`wire-${i}`} d={wire(side, s)} />
                <rect x="-3" y="-3" width="6" height="6">
                  <animateMotion dur={`${2.2 + s * 0.25}s`} repeatCount="indefinite">
                    <mpath href={`#wire-${i}`} />
                  </animateMotion>
                </rect>
              </g>
            ))}
          </svg>

          <ul className="sw-int-col sw-int-left" aria-label="Trading platforms and payments">
            {left.map(row)}
          </ul>

          <div className="sw-int-core" aria-live="polite">
            <div className="sw-int-core-head">
              <BrandMark className="sw-int-mark" />
              <span className="sw-wordmark">
                imperio<span className="text-primary">.</span>
              </span>
            </div>
            <p className="sw-int-core-cap">Orchestration</p>
            <div className="sw-int-core-heat" aria-hidden="true" />
            <div className="sw-int-core-read">
              <span className="sw-int-core-from">{tools[active]}</span>
              <span className="sw-int-core-arrow" aria-hidden="true">
                →
              </span>
              <span className="sw-int-core-to">{outcomes[active]}</span>
            </div>
          </div>

          <ul className="sw-int-col sw-int-right" aria-label="Support, CRM and data">
            {right.map(row)}
          </ul>
        </div>

        <div className="sw-int-status">
          <span>
            <i aria-hidden="true" />
            {pick === null
              ? "Orchestration preview"
              : `${tools[active]} → Imperio / ${outcomes[active]}`}
          </span>
          <span>12 systems · one core</span>
        </div>
      </div>
    </section>
  );
}
