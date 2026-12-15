import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Workflow,
  Code2,
  Plug,
  LineChart,
  Headphones,
  ChevronRight,
  ArrowUpRight,
} from "@/components/icons";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Bot,
    t: "Rulebook-Trained Discord/Intercom Support",
    d: "Our fastest entry-point pilot. AI support in Discord and Intercom grounded in your exact challenge rules. Handles NFP spikes and routes edge cases to staff.",
    tags: ["Discord", "Intercom", "NFP spikes", "Rule lookups"],
    scope: "Easiest pilot · 1–2 week launch · From $3,000+",
    isPilot: true,
    feedIndex: 0,
    scopeSlug: "rulebook-support",
  },
  {
    icon: Code2,
    t: "Checkout Recovery",
    d: "Low-friction ROI pilot that wins back traders who drop at checkout or blow a challenge. Triggers fast WhatsApp, email, and reset offers from your CRM.",
    tags: ["Cart recovery", "Blown resets", "CRM hooks"],
    scope: "Easiest pilot · 1–2 week launch · From $3,000+",
    isPilot: true,
    feedIndex: 1,
    scopeSlug: "checkout-recovery",
  },
  {
    icon: Workflow,
    t: "Payout Pre-Audits",
    d: "Strict rule-based code. We never let AI guess payout math. Scans IP overlaps, copy trading, drawdown rules, and KYC status for your risk desk.",
    tags: ["Deterministic SQL", "IP overlaps", "Copy trading", "Sumsub KYC"],
    scope: "Core build · Scoped on free teardown",
    isPilot: false,
    feedIndex: 2,
    scopeSlug: "payout-audit",
  },
  {
    icon: Plug,
    t: "IB & Affiliate Ops",
    d: "Smooth onboarding for affiliates and introducing brokers. Verifies KYC, issues tracking links, and syncs payout tiers automatically.",
    tags: ["IB portals", "KYC checks", "Payout tiers", "Webhooks"],
    scope: "Core build · Scoped on free teardown",
    isPilot: false,
    feedIndex: 3,
    scopeSlug: "ib-ops",
  },
  {
    icon: LineChart,
    t: "Broker & Stack Sync",
    d: "Direct links between MT4/MT5, cTrader, TradeLocker, Stripe, and your custom prop dashboard. All inside your private cloud.",
    tags: ["MT4 / MT5", "cTrader", "TradeLocker", "Prop APIs"],
    scope: "Core build · Scoped on free teardown",
    isPilot: false,
    feedIndex: 4,
    scopeSlug: "broker-sync",
  },
  {
    icon: Headphones,
    t: "Care & Monitoring",
    d: "We watch your systems through high-volatility market events, update rules when your plans change, and guard uptime.",
    tags: ["Scoped alerts", "Rule updates", "Agreed support"],
    scope: "Ongoing support · From $600/mo",
    isPilot: false,
    feedIndex: 5,
    scopeSlug: "care-monitoring",
  },
];

const feedTabs = [
  {
    id: "support",
    label: "Discord Support",
    channel: "DISCORD + INTERCOM",
    eventId: "TKT-3910",
    latency: "18ms",
    rows: [
      {
        step: "01",
        label: "Ticket #3910",
        meta: "Trader rule inquiry",
        value: "Trailing Drawdown",
        tone: "neutral" as const,
      },
      {
        step: "02",
        label: "Rulebook Check",
        meta: "Verified 2-step PDF spec",
        value: "Verified",
        tone: "emerald" as const,
      },
      {
        step: "03",
        label: "Policy Guard",
        meta: "Zero made-up promises",
        value: "Active",
        tone: "emerald" as const,
      },
      {
        step: "04",
        label: "Resolution",
        meta: "Posted to Discord ticket",
        value: "Solved in 4.2s",
        tone: "emerald" as const,
      },
    ],
    footer: "Answered directly from challenge rules inside your VPC",
  },
  {
    id: "recovery",
    label: "Checkout Recovery",
    channel: "STRIPE + CRM",
    eventId: "CHK-100K",
    latency: "11ms",
    rows: [
      {
        step: "01",
        label: "Challenge $100K",
        meta: "Stripe session dropped",
        value: "Abandoned",
        tone: "amber" as const,
      },
      {
        step: "02",
        label: "WhatsApp + Voice",
        meta: "Follow-up sequence triggered",
        value: "Sent",
        tone: "neutral" as const,
      },
      {
        step: "03",
        label: "Discount Guardrail",
        meta: "First-order 10% cap check",
        value: "Applied",
        tone: "neutral" as const,
      },
      {
        step: "04",
        label: "Status",
        meta: "Order completed on dashboard",
        value: "Recovered ($549)",
        tone: "emerald" as const,
      },
    ],
    footer: "Synced back to prop dashboard and Stripe order ledger",
  },
  {
    id: "payout",
    label: "Payout Audit",
    channel: "MT5 + SUMSUB",
    eventId: "EVT-8492",
    latency: "14ms",
    rows: [
      {
        step: "01",
        label: "Payout #8492",
        meta: "MT5 withdrawal request",
        value: "$14,200",
        tone: "neutral" as const,
      },
      {
        step: "02",
        label: "IP & Copy-Trade Scan",
        meta: "Deterministic rule code",
        value: "Passed",
        tone: "emerald" as const,
      },
      {
        step: "03",
        label: "Drawdown & News Math",
        meta: "Rule-based verification",
        value: "Verified",
        tone: "emerald" as const,
      },
      {
        step: "04",
        label: "Approval Gate",
        meta: "Threshold over $2,000",
        value: "Waiting on Risk Lead",
        tone: "amber" as const,
      },
    ],
    footer: "Zero AI guesswork on math. Held for Risk Lead sign-off",
  },
  {
    id: "ib-ops",
    label: "IB & Affiliate Ops",
    channel: "PARTNER + SUMSUB",
    eventId: "IB-2041",
    latency: "19ms",
    rows: [
      {
        step: "01",
        label: "Partner #2041",
        meta: "Affiliate application",
        value: "Tier-2 Desk",
        tone: "neutral" as const,
      },
      {
        step: "02",
        label: "Sumsub KYB + Doc",
        meta: "Identity check clear",
        value: "Verified",
        tone: "emerald" as const,
      },
      {
        step: "03",
        label: "Payout Tier Logic",
        meta: "Revenue share matrix",
        value: "15% Active",
        tone: "emerald" as const,
      },
      {
        step: "04",
        label: "Tracking Link",
        meta: "CRM & Prop Portal sync",
        value: "Provisioned",
        tone: "emerald" as const,
      },
    ],
    footer: "Affiliates cleared and synced without desk follow-ups",
  },
  {
    id: "broker-sync",
    label: "Broker & Stack Sync",
    channel: "MT5 + TRADELOCKER",
    eventId: "SYNC-718",
    latency: "9ms",
    rows: [
      {
        step: "01",
        label: "Stripe Settlement",
        meta: "Order #99210 confirmed",
        value: "Webhook In",
        tone: "neutral" as const,
      },
      {
        step: "02",
        label: "Account Provisioning",
        meta: "MT5 / TradeLocker bridge",
        value: "Created",
        tone: "emerald" as const,
      },
      {
        step: "03",
        label: "Credentials Dispatch",
        meta: "Dashboard & email",
        value: "Synced",
        tone: "emerald" as const,
      },
      {
        step: "04",
        label: "Audit Ledger",
        meta: "Private Postgres row",
        value: "Committed",
        tone: "emerald" as const,
      },
    ],
    footer: "Deterministic stack sync inside your isolated VPC",
  },
  {
    id: "care-monitoring",
    label: "Care & Monitoring",
    channel: "NFP WATCH + SLA",
    eventId: "MON-NFP",
    latency: "6ms",
    rows: [
      {
        step: "01",
        label: "NFP Surge Window",
        meta: "Inbound queue spike",
        value: "4.2x Load",
        tone: "amber" as const,
      },
      {
        step: "02",
        label: "Rate-Limit Guard",
        meta: "Worker pool scaled",
        value: "Steady",
        tone: "emerald" as const,
      },
      {
        step: "03",
        label: "Rule Spec Patch",
        meta: "2-step drawdown updated",
        value: "Deployed",
        tone: "emerald" as const,
      },
      {
        step: "04",
        label: "Pipeline Status",
        meta: "Error budget nominal",
        value: "Verified",
        tone: "emerald" as const,
      },
    ],
    footer: "Maintained through volatility spikes and plan updates",
  },
] as const;

export function ServicesAccordion() {
  const [open, setOpen] = useState(0);
  const [feed, setFeed] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);

  useEffect(() => {
    if (autoPaused) return;
    const t = setInterval(() => {
      if (document.querySelector("#services")?.getAttribute("data-motion") === "running") {
        setFeed((f) => (f + 1) % 3);
      }
    }, 4500);
    return () => clearInterval(t);
  }, [autoPaused]);

  const currentFeed = feedTabs[feed] ?? feedTabs[0];

  const renderServiceItem = (s: (typeof services)[number], i: number) => {
    const Icon = s.icon;
    const on = open === i;
    return (
      <div
        key={s.t}
        className={`service-item-btn group w-full max-w-[520px] overflow-hidden rounded-[20px] border text-left transition-all duration-300 ${
          s.isPilot
            ? on
              ? "border-primary/60 bg-card shadow-[0_20px_60px_-30px_oklch(0.69_0.225_40/0.25)]"
              : "border-primary/40 bg-card hover:border-primary/70"
            : on
              ? "border-border bg-card shadow-[0_20px_60px_-30px_oklch(0.3_0.05_50/0.35)]"
              : "border-border bg-card hover:border-foreground/20"
        }`}
      >
        <button
          type="button"
          aria-expanded={on}
          onClick={() => {
            setAutoPaused(true);
            setOpen(i);
            setFeed(s.feedIndex);
          }}
          className="flex w-full cursor-pointer items-center gap-3 px-5 py-4 text-left"
        >
          <Icon className="size-[18px] shrink-0 text-primary" />
          <span className="min-w-0 font-['Funnel_Display'] text-xl font-medium">{s.t}</span>
          {s.isPilot && (
            <span className="ml-auto shrink-0 whitespace-nowrap rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-primary">
              Easy pilot
            </span>
          )}
        </button>
        <div
          className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden px-5">
            <p className="text-[15px] leading-[1.65] text-muted-foreground">{s.d}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.tags.map((t, k) => (
                <span key={t} className={`rounded-md px-2.5 py-1 text-[13px] tag-${k % 4}`}>
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-7 mb-5 flex items-center justify-between gap-2 text-[15px]">
              <span className="text-muted-foreground">{s.scope}</span>
              <a
                href={`/contact?scope=${s.scopeSlug}`}
                className="flex shrink-0 items-center gap-1 font-medium text-primary transition-opacity hover:opacity-80"
              >
                Scope this <ChevronRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="services" className="mx-auto max-w-[1300px] px-6 py-32 md:py-40">
      <div data-reveal className="sw-shead">
        <p className="eyebrow">Services</p>
        <h2 className="mt-6 text-[40px] font-medium md:text-[56px]">
          What should run without bottlenecks?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[17px] text-muted-foreground">
          Start fast with a Rulebook Support or Checkout Recovery pilot ($3,000+), or scope full
          payout and broker infrastructure on a free teardown.
        </p>
      </div>
      <div className="mt-20 grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="order-2 flex w-full min-w-0 flex-col items-start gap-3 lg:order-1">
          <div className="text-[12.5px] font-medium tracking-[-0.005em] text-primary">
            Easiest entry-point pilots
          </div>
          {services.slice(0, 2).map((s, i) => renderServiceItem(s, i))}
          <div className="pt-3 text-[12.5px] font-medium tracking-[-0.005em] text-muted-foreground">
            Core backend &amp; retainers
          </div>
          {services.slice(2).map((s, i) => renderServiceItem(s, i + 2))}
        </div>

        <div
          data-reveal
          data-cinema="mesh"
          className="mesh sw-run order-1 flex w-full min-w-0 flex-col justify-between lg:sticky lg:top-28 lg:order-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Illustrative run · {currentFeed.label}
            </p>
            <button
              type="button"
              onClick={() => {
                setAutoPaused(true);
                const next = (feed + 1) % feedTabs.length;
                setFeed(next);
                setOpen(next);
              }}
              className="rounded-lg border border-border bg-card/85 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-foreground whitespace-nowrap transition-colors hover:border-primary hover:text-primary"
            >
              Simulate next event
            </button>
          </div>

          <div key={feed} className="sw-run-rows">
            {currentFeed.rows.map((row, i) => (
              <p
                key={row.label}
                className="word text-[19px] font-normal leading-snug tracking-[-0.01em] sm:text-[22px]"
                style={{ "--d": `${90 + i * 110}ms` } as React.CSSProperties}
              >
                <span className="inline-flex flex-wrap items-center justify-center gap-x-2">
                  {i === 2 && (
                    <span
                      aria-hidden="true"
                      className="inline-flex size-[18px] shrink-0 items-center justify-center rounded-full border border-primary/45 bg-card/70"
                    >
                      <span className="size-1.5 rounded-full bg-primary" />
                    </span>
                  )}
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className="text-muted-foreground/45" aria-hidden="true">
                    ·
                  </span>
                  <span className={i === 3 ? "text-primary" : "text-foreground"}>{row.value}</span>
                </span>
              </p>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4 font-mono text-[10px]">
            <div
              role="tablist"
              aria-label="Illustrative workflow scenarios"
              className="flex flex-wrap gap-1.5 tracking-[0.04em] sm:gap-2"
            >
              {feedTabs.slice(0, 3).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={feed === idx}
                  onClick={() => {
                    setAutoPaused(true);
                    setFeed(idx);
                    setOpen(idx);
                  }}
                  className={`min-h-[32px] whitespace-nowrap rounded-md border px-2.5 py-1 transition-colors ${
                    feed === idx
                      ? "border-primary/45 bg-primary/10 text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="mesh-active-label uppercase tracking-[0.16em] text-muted-foreground">
              {services[open]?.t}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

const cases = [
  {
    pill: "Blueprint 01 · Deterministic Code",
    tags: ["Prop Firms", "Payouts"],
    meta: "MT5 Trade Logs, IP Clusters & Risk Sign-Off",
    title: "Catch risky payouts before your team hits send.",
    body: "Every withdrawal runs through strict, rule-based code. We never let AI guess drawdown or payout math. Clean requests move forward fast. Risky ones pause for a one-click Risk Lead sign-off.",
    did: "Trade log scanner, IP & copy-trade rules, review queue",
    out: "Human sign-off before settlement",
    panelLabel: "PAYOUT & RISK AUDIT",
    rows: [
      ["Stage 01", "Scan MT5 & IP logs"],
      ["Stage 02", "Flag copy & news"],
      ["Stage 03", "Risk Lead sign-off"],
    ],
    checks: [
      ["IP overlap & copy-trading check", "Flagged", 92],
      ["Drawdown & news rules", "Checked", 84],
      ["High-risk payout pause", "Risk Lead", 68],
      ["Full payout audit trail", "Saved", 100],
    ],
  },
  {
    pill: "Blueprint 02 · Rulebook AI",
    tags: ["Discord & Intercom", "KYC Triage"],
    meta: "24/7 Trader Support & Sumsub Escalations",
    title: "Answer thousands of NFP tickets with zero guesswork.",
    body: "Your Discord and Intercom agents only pull answers from your verified rulebook and live account stats. Routine rule questions close in seconds. Sumsub KYC and payout edge cases route straight to human staff.",
    did: "Verified rulebook index, Discord/Intercom bot, KYC queue",
    out: "Zero made-up rules & fast staff handoff",
    panelLabel: "SUPPORT & KYC TRIAGE",
    rows: [
      ["Stage 01", "Discord / Intercom"],
      ["Stage 02", "Verified rulebook"],
      ["Stage 03", "KYC staff queue"],
    ],
    checks: [
      ["Rulebook-grounded replies", "Verified", 96],
      ["MT5 / TradeLocker rule sync", "Synced", 88],
      ["Sumsub KYC edge-case flag", "Staff queue", 72],
      ["Private ticket & KYC log", "Zero training", 100],
    ],
  },
] as const;

export function CaseStudies() {
  const [mobileCase, setMobileCase] = useState(0);

  return (
    <section id="work" className="mx-auto max-w-[1300px] px-6 py-32 md:py-40">
      <div data-reveal className="sw-ptop">
        <div>
          <p className="eyebrow">System blueprints</p>
          <h2>Built for trading volume.</h2>
          <p className="sw-ptop-intro">
            Illustrative system blueprints for MT4/MT5, cTrader, TradeLocker, and custom prop
            dashboards. Sample checks are not client performance results.
          </p>
        </div>
        <a className="sw-btn sw-solid" href="/contact?scope=core-build">
          Scope a system <ArrowUpRight className="sw-arr size-4" />
        </a>
      </div>
      <div
        role="tablist"
        aria-label="System blueprint switcher"
        className="mt-7 grid grid-cols-2 gap-1.5 rounded-[12px] border border-border bg-card/85 p-1.5 md:hidden"
      >
        {[
          ["01", "Payout Audits"],
          ["02", "Rulebook AI"],
        ].map(([num, label], i) => {
          const activeCase = mobileCase === i;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={activeCase}
              onClick={() => setMobileCase(i)}
              className={`flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-[8px] px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-all ${
                activeCase
                  ? "border border-primary/45 bg-primary/12 text-foreground shadow-[0_0_16px_-6px_oklch(0.69_0.225_40/0.6)]"
                  : "border border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className={activeCase ? "text-primary" : "text-muted-foreground/70"}>
                {num}
              </span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
      <div className="sw-bp-list">
        {cases.map((c, i) => (
          <article
            key={c.title}
            data-reveal
            className={`sw-bp ${mobileCase === i ? "grid" : "hidden md:grid"}`}
            data-flip={i % 2 ? true : undefined}
          >
            <div className="sw-bp-copy">
              <p className="sw-bp-num">0{i + 1}</p>
              <p className="sw-bp-pill">
                {c.pill}
                {c.tags.map((t) => (
                  <span key={t}> · {t}</span>
                ))}
              </p>
              <p className="sw-bp-meta">{c.meta}</p>
              <h3>{c.title}</h3>
              <p className="sw-bp-body">{c.body}</p>
              <dl className="sw-bp-dl">
                <div>
                  <dt>Core modules</dt>
                  <dd>{c.did}</dd>
                </div>
                <div>
                  <dt>Control layer</dt>
                  <dd>{c.out}</dd>
                </div>
              </dl>
              <a
                href={`/contact?scope=${i === 0 ? "payout-audit" : "rulebook-support"}`}
                className="sw-btn sw-line"
              >
                Discuss this architecture <ChevronRight className="sw-arr size-4" />
              </a>
            </div>
            <div className="sw-bp-plate">
              <div className="sw-bp-head">
                <span>
                  <i aria-hidden="true" />
                  {c.panelLabel}
                </span>
                <span>Architecture spec</span>
              </div>
              <div className="sw-bp-track">
                {c.rows.map(([l, v], k) => (
                  <div key={l} className="sw-bp-stage" data-k={k}>
                    <span className="sw-bp-stage-l">{l}</span>
                    <span className="sw-bp-stage-v">{v}</span>
                  </div>
                ))}
              </div>
              <ul className="sw-bp-checks">
                {c.checks.map(([label, state, w]) => (
                  <li key={label}>
                    <span className="sw-bp-check-l">{label}</span>
                    <span className="sw-bp-meter" aria-hidden="true">
                      {Array.from({ length: 10 }, (_, d) => (
                        <i key={d} data-on={d < Math.round((w as number) / 10) || undefined} />
                      ))}
                    </span>
                    <span className="sw-bp-state">{state}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  [
    "01. Map the desk",
    "Find the real bottleneck",
    "We audit your payout queue, support tickets, and checkout drop-offs so we fix what slows growth first.",
  ],
  [
    "02. Design",
    "Set clear rules and gates",
    "We map every check across MT4/MT5, cTrader, TradeLocker, and your dashboard, with human sign-off on payouts.",
  ],
  [
    "03. Build",
    "Ship weekly on your servers",
    "Engineers deploy tested workflows inside your private cloud every week. No months of waiting.",
  ],
  [
    "04. Run & tune",
    "Hold steady under volume",
    "We monitor pipelines through NFP and CPI spikes, update rules fast when plans change, and protect uptime.",
  ],
];

function StepArt({ i }: { i: number }) {
  // Two-ink print: heat = halftone dots in the accent, structure = 1px ink rules, square everything.
  const ink = "currentColor";
  const label = {
    fontSize: 10,
    fill: ink,
    fillOpacity: 0.55,
    fontFamily: "var(--sw-font, Helvetica)",
    letterSpacing: 1.6,
  } as const;
  const defs = (
    <defs>
      <pattern id={`ht${i}`} width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="3.5" cy="3.5" r="2.3" fill="var(--sw-accent, #ff4f12)" />
      </pattern>
      <pattern id={`hs${i}`} width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="3.5" cy="3.5" r="1.1" fill="var(--sw-accent, #ff4f12)" />
      </pattern>
      <pattern id={`hc${i}`} width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="0.9" fill={ink} fillOpacity=".5" />
      </pattern>
      <linearGradient id={`fade${i}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <mask id={`m${i}`}>
        <rect width="400" height="300" fill={`url(#fade${i})`} />
      </mask>
    </defs>
  );
  return (
    <svg viewBox="0 0 400 300" className="sw-art h-full w-full" preserveAspectRatio="xMidYMid meet">
      {defs}
      {i === 0 && (
        <g>
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 9 }).map((_, c) => {
              const hit = r === 3 && c === 5;
              return hit ? (
                <rect
                  key={`${r}-${c}`}
                  x={62 + c * 32}
                  y={58 + r * 32}
                  width="20"
                  height="20"
                  fill="var(--sw-accent, #ff4f12)"
                />
              ) : (
                <circle
                  key={`${r}-${c}`}
                  cx={72 + c * 32}
                  cy={68 + r * 32}
                  r={2.4}
                  fill={ink}
                  fillOpacity=".55"
                />
              );
            }),
          )}
          <g className="scan-lens">
            <circle cx="0" cy="0" r="42" fill={`url(#hs${i})`} stroke={ink} strokeWidth="1" />
            <path d="M30 30 L54 54" stroke={ink} strokeWidth="3" />
          </g>
          <line x1="62" x2="338" y1="252" y2="252" stroke={ink} strokeOpacity=".25" />
          <text x="62" y="272" {...label}>
            ILLUSTRATIVE CHECK MAP
          </text>
        </g>
      )}
      {i === 1 && (
        <g>
          {[
            "M104 150 H120 V90 H136",
            "M104 150 H120 V210 H136",
            "M204 90 H225 V150 H246",
            "M204 210 H225 V150 H246",
            "M314 150 L340 150",
          ].map((d, n) => (
            <g key={n}>
              <path d={d} fill="none" stroke={ink} strokeOpacity=".45" strokeWidth="1" />
              <rect x="-3" y="-3" width="6" height="6" fill="var(--sw-accent, #ff4f12)">
                <animateMotion dur={`${2 + n * 0.3}s`} repeatCount="indefinite" path={d} />
              </rect>
            </g>
          ))}
          {(
            [
              [70, 150],
              [170, 90],
              [170, 210],
              [280, 150],
            ] as const
          ).map(([x, y], n) => (
            <g key={n}>
              <rect
                x={x - 34}
                y={y - 18}
                width="68"
                height="36"
                fill="var(--sw-paper, #0e0e0f)"
                stroke={ink}
                strokeWidth="1"
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                {...label}
                fillOpacity={0.85}
                fontWeight="700"
              >
                {["INGEST", "RULES", "RISK", "QUEUE"][n]}
              </text>
            </g>
          ))}
          <rect x="342" y="140" width="20" height="20" fill="var(--sw-accent, #ff4f12)" />
        </g>
      )}
      {i === 2 && (
        <g>
          {[0, 1, 2, 3].map((n) => {
            const y = 196 - n * 42;
            const top = n === 3;
            return (
              <g key={n} className="build-layer" style={{ "--n": n } as React.CSSProperties}>
                <rect
                  x="70"
                  y={y}
                  width="260"
                  height="32"
                  fill={top ? `url(#ht${i})` : `url(#hc${i})`}
                />
                <rect
                  x="70"
                  y={y}
                  width="260"
                  height="32"
                  fill="none"
                  stroke={ink}
                  strokeOpacity={top ? 0.9 : 0.4}
                />
                <text x="340" y={y + 20} {...label} fillOpacity={top ? 0.9 : 0.4}>
                  0{n + 1}
                </text>
              </g>
            );
          })}
          <text x="70" y="276" {...label}>
            SLICE 04 · VERIFIED IN STAGING
          </text>
        </g>
      )}
      {i === 3 && (
        <g>
          {[70, 120, 170, 220].map((y) => (
            <line key={y} x1="30" x2="370" y1={y} y2={y} stroke={ink} strokeOpacity=".12" />
          ))}
          <path
            d="M30 210 C80 205 100 180 140 170 S200 150 230 120 S300 90 370 60 V240 H30Z"
            fill={`url(#ht${i})`}
            mask={`url(#m${i})`}
          />
          <path
            d="M30 210 C80 205 100 180 140 170 S200 150 230 120 S300 90 370 60"
            fill="none"
            stroke={ink}
            strokeWidth="2"
            pathLength={1}
            strokeDasharray="1"
            style={{ animation: "draw 3s ease-in-out infinite alternate" }}
          />
          <line x1="30" x2="370" y1="240" y2="240" stroke={ink} strokeOpacity=".5" />
          <rect x="363" y="53" width="14" height="14" fill="var(--sw-accent, #ff4f12)">
            <animate attributeName="opacity" values="1;.35;1" dur="1.6s" repeatCount="indefinite" />
          </rect>
          <text x="30" y="40" {...label}>
            ILLUSTRATIVE LOAD PROFILE
          </text>
        </g>
      )}
    </svg>
  );
}

const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);
const STICKY_BASE_TOP = 104;
const STICKY_STEP_OFFSET = 14;

export function ProcessBand() {
  const sequenceRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [mobileStep, setMobileStep] = useState(0);

  useEffect(() => {
    const sequence = sequenceRef.current;
    const deck = deckRef.current;
    if (!sequence || !deck) return;

    const desktop = matchMedia("(min-width: 900px)");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const cards = [...deck.querySelectorAll<HTMLElement>(".process-card")];

    let frame = 0;
    let inView = true;

    const reset = () => {
      sequence.style.removeProperty("--process-progress");
      sequence.style.removeProperty("--process-ratio");
      cards.forEach((card) => {
        card.style.removeProperty("transform");
        card.style.removeProperty("filter");
        card.style.removeProperty("--card-surge");
        card.style.removeProperty("--plate-sheen-y");
        card.removeAttribute("data-active");
        card.removeAttribute("data-reached");
      });
    };

    const getZoom = () => parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;

    // Compute each card's un-stuck flow offset relative to the deck top so scroll targets stay exact.
    const getUnpinnedDeckTops = () => {
      const gap = parseFloat(getComputedStyle(deck).rowGap || "24") || 24;
      const tops: number[] = [];
      let cursor = 0;
      for (const card of cards) {
        tops.push(cursor);
        cursor += card.offsetHeight + gap;
      }
      return tops;
    };

    const update = () => {
      frame = 0;
      if (!desktop.matches || motion.matches) {
        reset();
        return;
      }

      const zoom = getZoom();
      const deckRect = deck.getBoundingClientRect();
      const tops = getUnpinnedDeckTops();

      // Measure how close each card i is to landing on its sticky rail.
      const cardProgress = cards.map((_, i) => {
        if (i === 0) return 1;
        const naturalViewportTop = deckRect.top + (tops[i] ?? 0) * zoom;
        const targetStickyTop = (STICKY_BASE_TOP + i * STICKY_STEP_OFFSET) * zoom;
        const transitionDistance = 320 * zoom;
        const raw = clamp01(1 - (naturalViewportTop - targetStickyTop) / transitionDistance);
        return raw * raw * (3 - 2 * raw);
      });

      let nextActive = 0;
      for (let i = 1; i < cardProgress.length; i++) {
        if ((cardProgress[i] ?? 0) >= 0.55) nextActive = i;
      }

      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive;
        setActive(nextActive);
      }

      const overall =
        cardProgress.slice(1).reduce((acc, v) => acc + v, 0) / Math.max(1, cards.length - 1);
      sequence.style.setProperty("--process-progress", `${(overall * 100).toFixed(2)}%`);
      sequence.style.setProperty("--process-ratio", overall.toFixed(4));

      cards.forEach((card, i) => {
        const enter = cardProgress[i] ?? 1;
        let depth = 0;
        for (let j = i + 1; j < cardProgress.length; j++) {
          depth += cardProgress[j] ?? 0;
        }

        const scale = (0.985 + 0.015 * enter) * (1 - depth * 0.036);
        const shiftY = -depth * 6;
        const brightness = Math.max(0.4, 1 - depth * 0.22);
        const surge = i === 0 ? 0 : Math.sin(enter * Math.PI);
        const sheenY = -50 + enter * 130;

        card.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.filter = depth > 0.01 ? `brightness(${brightness.toFixed(3)})` : "none";
        card.style.setProperty("--card-surge", surge.toFixed(4));
        card.style.setProperty("--plate-sheen-y", `${sheenY.toFixed(1)}%`);

        if (i === nextActive) card.setAttribute("data-active", "true");
        else card.removeAttribute("data-active");

        if ((cardProgress[i] ?? 0) >= 0.55 || i === 0) card.setAttribute("data-reached", "true");
        else card.removeAttribute("data-reached");
      });
    };

    const schedule = () => {
      if (frame || document.hidden) return;
      if (!inView) {
        const rect = sequence.getBoundingClientRect();
        if (rect.top > innerHeight + 280 || rect.bottom < -280) return;
        inView = true;
      }
      frame = requestAnimationFrame(update);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      update();
    };

    const viewObserver = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) schedule();
      },
      { rootMargin: "240px 0px" },
    );
    viewObserver.observe(sequence);

    const mobileObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).setAttribute("data-card-in", "true");
          mobileObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.14 },
    );
    cards.forEach((card) => mobileObserver.observe(card));

    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", sync);
    desktop.addEventListener("change", sync);
    motion.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(frame);
      viewObserver.disconnect();
      mobileObserver.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", sync);
      desktop.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
      reset();
    };
  }, []);

  const jumpTo = (index: number) => {
    const deck = deckRef.current;
    if (!deck) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (matchMedia("(min-width: 900px)").matches) {
      const zoom = parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      const cards = [...deck.querySelectorAll<HTMLElement>(".process-card")];
      const gap = parseFloat(getComputedStyle(deck).rowGap || "24") || 24;
      let offset = 0;
      for (let i = 0; i < index; i++) {
        offset += (cards[i]?.offsetHeight ?? 340) + gap;
      }
      const deckDocTop = deck.getBoundingClientRect().top + scrollY;
      const targetTop =
        deckDocTop + offset * zoom - (STICKY_BASE_TOP + index * STICKY_STEP_OFFSET) * zoom;
      scrollTo({ top: Math.max(0, targetTop), behavior: reduced ? "auto" : "smooth" });
      return;
    }
    document
      .getElementById(`process-step-${index}`)
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <section id="process" className="ink bg-background text-foreground">
      <div className="mx-auto max-w-[1300px] px-6 pt-24 pb-16 md:pt-32 md:pb-20">
        <div data-reveal className="sw-shead">
          <p className="eyebrow">How we work</p>
          <h2 className="mx-auto mt-6 max-w-2xl text-[40px] font-medium md:text-[56px]">
            From manual queues to audited infrastructure.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.6] text-muted-foreground">
            You inspect every rule check, escalation gate, and platform hook at each stage before
            production cutover.
          </p>
          <Button asChild variant="studio" size="lg" className="mt-8 h-12">
            <a href="/contact">
              Get my free teardown <ArrowUpRight />
            </a>
          </Button>
        </div>

        <div ref={sequenceRef} className="process-sequence relative mx-auto max-w-[1100px]">
          <div className="process-console">
            <span className="process-console-label">
              <span aria-hidden />
              Delivery sequence
            </span>
            <div className="process-nav" aria-label="Process stages">
              {steps.map(([k], i) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => jumpTo(i)}
                  data-reached={active >= i}
                  aria-current={active === i ? "step" : undefined}
                  aria-label={`Go to ${k?.slice(4) ?? "stage"}`}
                >
                  <span className="process-nav-badge">0{i + 1}</span>
                  <span>{k?.slice(4)}</span>
                </button>
              ))}
              <svg
                viewBox="0 0 1000 24"
                preserveAspectRatio="none"
                className="process-bus-svg"
                aria-hidden="true"
              >
                <path d="M125 12 H875" className="process-bus-guide" />
                <path
                  d="M125 12 H875"
                  pathLength={100}
                  className="process-bus-aura"
                  style={{
                    strokeDasharray: 100,
                    strokeDashoffset: "calc(100 - var(--process-ratio, 0) * 100)",
                  }}
                />
                <path
                  d="M125 12 H875"
                  pathLength={100}
                  className="process-bus-fill"
                  style={{
                    strokeDasharray: 100,
                    strokeDashoffset: "calc(100 - var(--process-ratio, 0) * 100)",
                  }}
                />
                {[125, 375, 625, 875].map((cx, idx) => (
                  <g key={cx} className="process-bus-node" data-reached={active >= idx}>
                    <circle cx={cx} cy={12} r={8} className="process-bus-node-halo" />
                    <circle cx={cx} cy={12} r={4.5} className="process-bus-node-ring" />
                    <circle cx={cx} cy={12} r={2} className="process-bus-node-core" />
                  </g>
                ))}
              </svg>
            </div>
            <span className="process-counter">
              <span className="hidden min-[900px]:inline">
                0{active + 1} / 0{steps.length}
              </span>
              <span className="min-[900px]:hidden">
                0{mobileStep + 1} / 0{steps.length}
              </span>
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Mobile delivery stages"
            className="mb-4 grid grid-cols-4 gap-1.5 rounded-[12px] border border-border bg-card/85 p-1.5 min-[900px]:hidden"
          >
            {["Map", "Design", "Build", "Run"].map((shortLabel, i) => {
              const selected = mobileStep === i;
              return (
                <button
                  key={shortLabel}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMobileStep(i)}
                  className={`flex min-h-[40px] flex-col items-center justify-center rounded-[8px] px-1.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] whitespace-nowrap transition-all ${
                    selected
                      ? "border border-primary/50 bg-primary/14 text-foreground shadow-[0_0_16px_-6px_oklch(0.69_0.225_40/0.6)]"
                      : "border border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span
                    className={`text-[9px] leading-none ${selected ? "text-primary" : "text-muted-foreground/65"}`}
                  >
                    0{i + 1}
                  </span>
                  <span className="mt-1 leading-none">{shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div ref={deckRef} className="process-deck">
            {steps.map(([k, t, d], i) => (
              <article
                id={`process-step-${i}`}
                key={k}
                className={`process-card stack-card ${mobileStep === i ? "grid" : "hidden min-[900px]:grid"} overflow-hidden rounded-[22px] border border-border bg-card md:grid-cols-[1fr_1.05fr]`}
                style={{ "--i": i, zIndex: i + 1 } as React.CSSProperties}
              >
                <div className="process-copy flex flex-col justify-between p-7 md:p-10">
                  <div className="process-copy-meta flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <span className="size-1.5 bg-primary" />
                      {k!.slice(4)}
                    </span>
                    <span>
                      0{i + 1} / 0{steps.length}
                    </span>
                  </div>
                  <div className="process-copy-main mt-8 md:mt-0">
                    <h3 className="text-[30px] font-medium leading-[1.06] md:text-[42px]">{t}</h3>
                    <p className="mt-4 max-w-sm text-[15px] leading-[1.65] text-muted-foreground md:text-[16px]">
                      {d}
                    </p>
                  </div>
                  <div className="process-copy-pips mt-8 flex gap-1.5 md:mt-0">
                    {steps.map((_, j) => (
                      <span
                        key={j}
                        className={`h-[3px] flex-1 rounded-full ${j <= i ? "bg-primary" : "bg-border"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="process-art aspect-[4/3] border-t border-border bg-background/40 p-5 text-foreground sm:p-7 md:aspect-auto md:min-h-[340px] md:border-l md:border-t-0 md:p-8">
                  <StepArt i={i} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
