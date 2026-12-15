import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GuideShell } from "@/components/GuidePages";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check, Gauge, ShieldCheck } from "@/components/icons";
import { guideOrigin } from "@/content/automation-guides";

export const Route = createFileRoute("/tools/payout-risk-simulator")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Payout & Copy-Trade Risk Pre-Audit Simulator | Imperio" },
      {
        name: "description",
        content:
          "Interactive prop firm payout risk pre-audit simulator. Test IP overlaps, synced entry timestamps, drawdown limits, and news-trading rules before settlement.",
      },
      { property: "og:title", content: "Payout & Copy-Trade Risk Pre-Audit Simulator | Imperio" },
      {
        property: "og:description",
        content:
          "Simulate deterministic payout risk gates across MT5, cTrader, and TradeLocker accounts with live JSON audit output.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${guideOrigin}/tools/payout-risk-simulator` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${guideOrigin}/tools/payout-risk-simulator` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Payout & Copy-Trade Risk Pre-Audit Simulator",
          url: `${guideOrigin}/tools/payout-risk-simulator`,
          applicationCategory: "SecurityApplication",
          operatingSystem: "All",
          description:
            "Interactive deterministic payout pre-audit simulator checking drawdown math, IP clusters, synced entries, and KYC state for trading firms.",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }),
      },
    ],
  }),
  component: PayoutRiskSimulatorPage,
});

type KycState = "verified" | "pending" | "mismatch";

const presets = [
  {
    name: "Clean Under-Cap Payout",
    amount: 1450,
    drawdownPct: 1.8,
    ipMatches: 0,
    syncedTrades: 0,
    newsHit: false,
    kyc: "verified" as KycState,
    autoCap: 2000,
  },
  {
    name: "High-Value Clean Hold",
    amount: 14200,
    drawdownPct: 2.1,
    ipMatches: 0,
    syncedTrades: 0,
    newsHit: false,
    kyc: "verified" as KycState,
    autoCap: 2000,
  },
  {
    name: "Copy-Trade Cluster Breach",
    amount: 8400,
    drawdownPct: 3.4,
    ipMatches: 4,
    syncedTrades: 9,
    newsHit: false,
    kyc: "verified" as KycState,
    autoCap: 2000,
  },
  {
    name: "NFP Straddle & KYC Hold",
    amount: 4900,
    drawdownPct: 4.7,
    ipMatches: 1,
    syncedTrades: 2,
    newsHit: true,
    kyc: "pending" as KycState,
    autoCap: 2000,
  },
];

function PayoutRiskSimulatorPage() {
  const [amount, setAmount] = useState(14200);
  const [drawdownPct, setDrawdownPct] = useState(2.1);
  const [ipMatches, setIpMatches] = useState(3);
  const [syncedTrades, setSyncedTrades] = useState(7);
  const [newsHit, setNewsHit] = useState(false);
  const [kyc, setKyc] = useState<KycState>("verified");
  const [autoCap, setAutoCap] = useState(2000);
  const [copiedJson, setCopiedJson] = useState(false);

  const evaluation = useMemo(() => {
    let score = 0;
    const checks: Array<{
      rule: string;
      status: "PASS" | "REVIEW" | "BREACH";
      detail: string;
    }> = [];

    // 1. Drawdown limit check (5.0% daily cap)
    if (drawdownPct >= 5.0) {
      score += 55;
      checks.push({
        rule: "Daily Drawdown Math",
        status: "BREACH",
        detail: `${drawdownPct.toFixed(1)}% exceeded 5.0% firm limit`,
      });
    } else if (drawdownPct >= 4.2) {
      score += 15;
      checks.push({
        rule: "Daily Drawdown Math",
        status: "REVIEW",
        detail: `${drawdownPct.toFixed(1)}% within 0.8% of 5.0% limit`,
      });
    } else {
      checks.push({
        rule: "Daily Drawdown Math",
        status: "PASS",
        detail: `${drawdownPct.toFixed(1)}% safely under 5.0% limit`,
      });
    }

    // 2. Synced copy-trade timestamp cluster
    if (syncedTrades >= 4) {
      score += 45;
      checks.push({
        rule: "Copy-Trade Timing Scan",
        status: "BREACH",
        detail: `${syncedTrades} trades filled within 400ms across other logins`,
      });
    } else if (syncedTrades > 0) {
      score += 18;
      checks.push({
        rule: "Copy-Trade Timing Scan",
        status: "REVIEW",
        detail: `${syncedTrades} near-simultaneous fills detected`,
      });
    } else {
      checks.push({
        rule: "Copy-Trade Timing Scan",
        status: "PASS",
        detail: "Zero synced millisecond entries detected",
      });
    }

    // 3. Shared IP / Device cluster
    if (ipMatches >= 3) {
      score += 30;
      checks.push({
        rule: "IP & Device Cluster",
        status: "BREACH",
        detail: `Shared subnet or ASN matched ${ipMatches} distinct accounts`,
      });
    } else if (ipMatches > 0) {
      score += 12;
      checks.push({
        rule: "IP & Device Cluster",
        status: "REVIEW",
        detail: `${ipMatches} shared IP login(s) flagged for context`,
      });
    } else {
      checks.push({
        rule: "IP & Device Cluster",
        status: "PASS",
        detail: "Unique residential IP & device fingerprint",
      });
    }

    // 4. News window
    if (newsHit) {
      score += 22;
      checks.push({
        rule: "NFP / CPI News Window",
        status: "REVIEW",
        detail: "Position opened within +/- 2 min of high-impact release",
      });
    } else {
      checks.push({
        rule: "NFP / CPI News Window",
        status: "PASS",
        detail: "Zero restricted calendar trades",
      });
    }

    // 5. Sumsub KYC
    if (kyc === "mismatch") {
      score += 50;
      checks.push({
        rule: "Sumsub KYC Verification",
        status: "BREACH",
        detail: "Document name or country mismatch flagged",
      });
    } else if (kyc === "pending") {
      score += 20;
      checks.push({
        rule: "Sumsub KYC Verification",
        status: "REVIEW",
        detail: "Waiting on trader proof-of-address re-upload",
      });
    } else {
      checks.push({
        rule: "Sumsub KYC Verification",
        status: "PASS",
        detail: "Verified green status with zero AML hits",
      });
    }

    // 6. Dollar threshold gate
    if (amount > autoCap) {
      checks.push({
        rule: "Auto-Approve Dollar Gate",
        status: "REVIEW",
        detail: `$${amount.toLocaleString()} exceeds $${autoCap.toLocaleString()} auto-pass cap`,
      });
    } else {
      checks.push({
        rule: "Auto-Approve Dollar Gate",
        status: "PASS",
        detail: `$${amount.toLocaleString()} within $${autoCap.toLocaleString()} auto-pass cap`,
      });
    }

    const boundedScore = Math.min(100, score);
    const hasBreach = checks.some((c) => c.status === "BREACH");
    const hasReview = checks.some((c) => c.status === "REVIEW");

    const verdict = hasBreach
      ? ("HARD_BREACH_HOLD" as const)
      : hasReview || amount > autoCap
        ? ("HOLD_RISK_LEAD" as const)
        : ("AUTO_APPROVED" as const);

    const payload = {
      event: "payout.pre_audit.completed",
      requested_amount_usd: amount,
      auto_approve_cap_usd: autoCap,
      risk_score: boundedScore,
      drawdown_pct: drawdownPct,
      matched_ip_accounts: ipMatches,
      synced_entries_under_400ms: syncedTrades,
      news_window_violation: newsHit,
      sumsub_kyc: kyc,
      gate_decision: verdict,
    };

    return { boundedScore, checks, verdict, payload };
  }, [amount, drawdownPct, ipMatches, syncedTrades, newsHit, kyc, autoCap]);

  const jsonString = JSON.stringify(evaluation.payload, null, 2);

  const copyPayload = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      setCopiedJson(false);
    }
  };

  const verdictStyle =
    evaluation.verdict === "AUTO_APPROVED"
      ? {
          badge: "border-emerald-500/35 bg-emerald-500/15 text-emerald-400",
          label: "AUTO-APPROVED FOR SETTLEMENT",
        }
      : evaluation.verdict === "HOLD_RISK_LEAD"
        ? {
            badge: "border-primary/40 bg-primary/15 text-primary",
            label: "PAUSED FOR RISK LEAD SIGN-OFF",
          }
        : {
            badge: "border-red-500/40 bg-red-500/15 text-red-400",
            label: "HARD RISK BREACH FLAGGED",
          };

  return (
    <GuideShell>
      <main className="mx-auto max-w-[1240px] px-5 pt-12 pb-20 md:px-6 md:pt-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Imperio Automation
          </Link>
          <span>/</span>
          <Link to="/guides" className="hover:text-foreground">
            Engineering Hub
          </Link>
          <span>/</span>
          <span aria-current="page" className="text-foreground">
            Payout Risk Simulator
          </span>
        </nav>

        <header className="mt-8 border-b border-border pb-10">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-primary">
            <Gauge className="size-4" />
            Interactive Tool · 02
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-medium leading-[1.1] md:text-5xl">
            Payout &amp; Copy-Trade Risk Pre-Audit Simulator
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-[1.6] text-muted-foreground">
            Load a preset scenario or tweak the trade and session signals below to watch a
            deterministic risk gate score and route the payout request in real time.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => {
                  setAmount(preset.amount);
                  setDrawdownPct(preset.drawdownPct);
                  setIpMatches(preset.ipMatches);
                  setSyncedTrades(preset.syncedTrades);
                  setNewsHit(preset.newsHit);
                  setKyc(preset.kyc);
                  setAutoCap(preset.autoCap);
                }}
                className="min-h-[40px] rounded-lg border border-border bg-card px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {preset.name}
              </button>
            ))}
          </div>
        </header>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
          {/* Controls */}
          <section
            aria-label="Simulated payout parameters"
            className="min-w-0 space-y-6 rounded-[20px] border border-border bg-card p-6 md:p-8"
          >
            <h2 className="border-b border-border pb-4 text-xl font-medium text-foreground">
              Trade &amp; Session Inputs
            </h2>

            <SimSlider
              id="sim-amount"
              label="Requested Payout Amount"
              valueText={`$${amount.toLocaleString()}`}
              min={250}
              max={30000}
              step={250}
              value={amount}
              onChange={setAmount}
            />
            <SimSlider
              id="sim-cap"
              label="Auto-Approve Dollar Threshold"
              valueText={`$${autoCap.toLocaleString()}`}
              min={500}
              max={5000}
              step={500}
              value={autoCap}
              onChange={setAutoCap}
            />
            <SimSlider
              id="sim-dd"
              label="Peak Daily Drawdown Used (Limit: 5.0%)"
              valueText={`${drawdownPct.toFixed(1)}%`}
              min={0.2}
              max={6.0}
              step={0.1}
              value={drawdownPct}
              onChange={setDrawdownPct}
            />
            <SimSlider
              id="sim-ip"
              label="Matched Accounts on Same IP / ASN"
              valueText={`${ipMatches} account(s)`}
              min={0}
              max={8}
              step={1}
              value={ipMatches}
              onChange={setIpMatches}
            />
            <SimSlider
              id="sim-sync"
              label="Synced Entries Within 400ms Window"
              valueText={`${syncedTrades} trades`}
              min={0}
              max={15}
              step={1}
              value={syncedTrades}
              onChange={setSyncedTrades}
            />

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-background/40 p-4">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Opened Position in NFP / CPI Window
                </p>
                <p className="text-xs text-muted-foreground">
                  Flags orders opened within +/- 2 minutes of high-impact news
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={newsHit}
                onClick={() => setNewsHit((v) => !v)}
                className={`rounded-md border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  newsHit
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border bg-card text-muted-foreground"
                }`}
              >
                {newsHit ? "Triggered" : "Clear"}
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Sumsub KYC Status</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    ["verified", "Verified"],
                    ["pending", "Retry Queue"],
                    ["mismatch", "Mismatch"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setKyc(val)}
                    className={`min-h-[40px] rounded-lg border py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      kyc === val
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border bg-background/50 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Verdict & Live JSON */}
          <section
            aria-label="Deterministic gate verdict"
            className="min-w-0 space-y-5 rounded-[20px] border border-border bg-card p-6 md:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  Composite Risk Score
                </p>
                <p className="mt-1 font-display text-4xl font-medium text-foreground tabular-nums">
                  {evaluation.boundedScore}
                  <span className="ml-1 text-lg text-muted-foreground">/ 100</span>
                </p>
              </div>
              <span
                className={`rounded-md border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${verdictStyle.badge}`}
              >
                {verdictStyle.label}
              </span>
            </div>

            <div className="divide-y divide-border rounded-[14px] border border-border bg-background/40 px-4">
              {evaluation.checks.map((item) => {
                const badge =
                  item.status === "PASS"
                    ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-400"
                    : item.status === "REVIEW"
                      ? "border-primary/35 bg-primary/12 text-primary"
                      : "border-red-500/35 bg-red-500/12 text-red-400";
                return (
                  <div
                    key={item.rule}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">{item.rule}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] ${badge}`}
                    >
                      {item.status}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-[14px] border border-border bg-background/60">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Simulated VPC Audit Payload
                </span>
                <button
                  type="button"
                  onClick={copyPayload}
                  className="inline-flex min-h-[32px] items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-primary hover:underline"
                >
                  {copiedJson ? (
                    <>
                      <Check className="size-3" />
                      Copied
                    </>
                  ) : (
                    "Copy JSON"
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.65] text-foreground">
                <code>{jsonString}</code>
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <ShieldCheck className="size-4 text-primary" />
                Deploy this risk gate inside your VPC
              </span>
              <Button asChild size="lg" className="hero-button">
                <Link
                  to="/contact"
                  search={{
                    question: `Payout Risk Pre-Audit Brief: $${amount.toLocaleString()} payout test, auto-approve cap $${autoCap.toLocaleString()}, verdict ${evaluation.verdict}.`,
                  }}
                >
                  Start project brief
                  <span className="button-arrow">
                    <ArrowUpRight />
                  </span>
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </main>
    </GuideShell>
  );
}

function SimSlider({
  id,
  label,
  valueText,
  min,
  max,
  step,
  value,
  onChange,
}: {
  id: string;
  label: string;
  valueText: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        <span className="font-mono text-sm font-medium text-primary tabular-nums">{valueText}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-border accent-primary"
      />
    </div>
  );
}
