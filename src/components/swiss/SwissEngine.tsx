import { useEffect, useRef, useState } from "react";

/** The private-core architecture printed flat: six stages set like a timetable, the live one in heat ink. */
const stages = [
  {
    code: "01",
    label: "INGEST",
    detail: "MT5 / DISCORD",
    state: "SAMPLE FEED",
    ms: "12",
    telemetry: "MT5 + Discord ingest · NFP spike queue isolated (12 ms)",
  },
  {
    code: "02",
    label: "RULE CHECK",
    detail: "RISK & RULES",
    state: "RULES VERIFIED",
    ms: "14",
    telemetry: "Drawdown, IP match & news window rules verified (14 ms)",
  },
  {
    code: "03",
    label: "PRIVATE VAULT",
    detail: "ISOLATED KYC",
    state: "ISOLATED VPC",
    ms: "08",
    telemetry: "Trader KYC & trade ledger sealed inside your VPC (08 ms)",
  },
  {
    code: "04",
    label: "RISK GATE",
    detail: "HUMAN SIGN-OFF",
    state: "PAYOUT GATE",
    ms: "06",
    telemetry: "Deterministic payout audit gate · ready for human sign-off",
  },
  {
    code: "CORE",
    label: "ORCHESTRATION",
    detail: "CORE / 01",
    state: "ISOLATED",
    ms: "03",
    telemetry: "Dedicated orchestration core · zero public model training",
  },
  {
    code: "05",
    label: "DISPATCH",
    detail: "INTERCOM / PAYOUTS",
    state: "SENT",
    ms: "14",
    telemetry: "Approved payout & Intercom ticket queued for release (14 ms)",
  },
] as const;

export function SwissEngine() {
  const root = useRef<HTMLDivElement>(null);
  const [auto, setAuto] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const on = pick ?? auto;
  const s = stages[on] ?? stages[0];

  useEffect(() => {
    if (pick !== null) return;
    const el = root.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduced) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e?.isIntersecting)
        timer = window.setInterval(() => setAuto((v) => (v + 1) % stages.length), 2200);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [pick]);

  return (
    <div ref={root} className="sw-eng" role="group" aria-labelledby="sw-eng-title">
      <header className="sw-eng-head">
        <div>
          <p id="sw-eng-title" className="sw-eng-title">
            IMPERIO PRIVATE CORE
          </p>
          <p className="sw-eng-sub">PRIVATE INFRASTRUCTURE ARCHITECTURE</p>
        </div>
        <div className="sw-eng-status">
          <span className="sw-eng-live" aria-hidden />
          SYSTEM READY · ZERO DATA RETENTION
          <b>ISOLATED STACK</b>
        </div>
      </header>

      <ol className="sw-eng-track" onMouseLeave={() => setPick(null)}>
        {stages.map((st, i) => (
          <li key={st.label} data-on={i === on || undefined} data-done={i < on || undefined}>
            <button
              type="button"
              onMouseEnter={() => setPick(i)}
              onFocus={() => setPick(i)}
              onBlur={() => setPick(null)}
              aria-pressed={i === on}
              aria-label={`Inspect ${st.code} / ${st.label}`}
            >
              <span className="sw-eng-code">{st.code}</span>
              <span className="sw-eng-plate" aria-hidden />
              <span className="sw-eng-label">{st.label}</span>
              <span className="sw-eng-detail">{st.detail}</span>
            </button>
          </li>
        ))}
      </ol>

      <footer className="sw-eng-readout" aria-live="polite">
        <div className="sw-eng-ms">
          {s.ms}
          <small>ms</small>
        </div>
        <div className="sw-eng-tel">
          <span className="sw-eng-state">{s.state}</span>
          <p>{s.telemetry}</p>
        </div>
        <div className="sw-eng-meter" aria-hidden>
          {stages.map((st, i) => (
            <span key={st.label} data-on={i <= on || undefined} />
          ))}
        </div>
      </footer>
    </div>
  );
}
