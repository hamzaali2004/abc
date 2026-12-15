import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GuideShell } from "@/components/GuidePages";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Calculator, Check, ShieldCheck } from "@/components/icons";
import { guideOrigin } from "@/content/automation-guides";

export const Route = createFileRoute("/tools/prop-firm-roi-calculator")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Prop Firm Support & Payout ROI Calculator | Imperio" },
      {
        name: "description",
        content:
          "Free prop firm ROI calculator. Estimate monthly Discord/Intercom hours saved, faster payout pre-audits, recovered checkouts, and prevented payout leakage.",
      },
      { property: "og:title", content: "Prop Firm Support & Payout ROI Calculator | Imperio" },
      {
        property: "og:description",
        content:
          "Model exact support hours saved, checkout recovery revenue, and payout leakage prevented across MT5, cTrader, and TradeLocker desks.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${guideOrigin}/tools/prop-firm-roi-calculator` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${guideOrigin}/tools/prop-firm-roi-calculator` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Prop Firm Support & Payout ROI Calculator",
          url: `${guideOrigin}/tools/prop-firm-roi-calculator`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "All",
          description:
            "Interactive ROI calculator estimating support deflection, payout audit savings, and recovered challenge revenue for prop trading firms.",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }),
      },
    ],
  }),
  component: PropFirmRoiCalculatorPage,
});

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function PropFirmRoiCalculatorPage() {
  const [monthlyOrders, setMonthlyOrders] = useState(3500);
  const [monthlyTickets, setMonthlyTickets] = useState(6500);
  const [monthlyPayouts, setMonthlyPayouts] = useState(420);
  const [avgChallengePrice, setAvgChallengePrice] = useState(249);
  const [avgPayoutValue, setAvgPayoutValue] = useState(1850);
  const [agentHourlyCost, setAgentHourlyCost] = useState(24);
  const [leakageCatchRate, setLeakageCatchRate] = useState(3.5);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const metrics = useMemo(() => {
    // 70% of routine rulebook/status tickets deflected, saving ~6 mins per ticket.
    const supportHoursSaved = Math.round((monthlyTickets * 0.7 * 6) / 60);
    // 80% faster pre-audit screening on ~14 mins manual IP/copy-trade review per payout.
    const payoutAuditHoursSaved = Math.round((monthlyPayouts * 0.8 * 14) / 60);
    const totalHoursSaved = supportHoursSaved + payoutAuditHoursSaved;
    const laborSavingsUsd = Math.round(totalHoursSaved * agentHourlyCost);

    // Conservative 5% checkout/reset recovery across dropped carts (assumed 1.2x completed orders drop off).
    const estimatedDroppedCheckouts = Math.round(monthlyOrders * 1.15);
    const recoveredOrders = Math.round(estimatedDroppedCheckouts * 0.05);
    const recoveredRevenueUsd = recoveredOrders * avgChallengePrice;

    // Prevented risky payout leakage from IP overlap & copy-trade clusters caught pre-settlement.
    const preventedLeakageUsd = Math.round(
      monthlyPayouts * avgPayoutValue * (leakageCatchRate / 100),
    );

    const totalMonthlyImpactUsd = laborSavingsUsd + recoveredRevenueUsd + preventedLeakageUsd;
    const annualImpactUsd = totalMonthlyImpactUsd * 12;

    return {
      supportHoursSaved,
      payoutAuditHoursSaved,
      totalHoursSaved,
      laborSavingsUsd,
      recoveredOrders,
      recoveredRevenueUsd,
      preventedLeakageUsd,
      totalMonthlyImpactUsd,
      annualImpactUsd,
    };
  }, [
    monthlyOrders,
    monthlyTickets,
    monthlyPayouts,
    avgChallengePrice,
    avgPayoutValue,
    agentHourlyCost,
    leakageCatchRate,
  ]);

  const briefQuestion = `ROI Calculator Estimate: ${monthlyOrders} orders/mo, ${monthlyTickets} tickets/mo, ${monthlyPayouts} payouts/mo. Projected monthly impact: ${usd.format(metrics.totalMonthlyImpactUsd)}/mo.`;

  const copyResults = async () => {
    try {
      await navigator.clipboard.writeText(
        `${briefQuestion} (${metrics.totalHoursSaved} staff hrs saved, ${usd.format(metrics.recoveredRevenueUsd)} recovered checkouts, ${usd.format(metrics.preventedLeakageUsd)} prevented payout leakage).`,
      );
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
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
            ROI Calculator
          </span>
        </nav>

        <header className="mt-8 border-b border-border pb-10">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-primary">
            <Calculator className="size-4" />
            Interactive Tool · 01
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-medium leading-[1.1] md:text-5xl">
            Prop Firm Support &amp; Payout ROI Calculator
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-[1.6] text-muted-foreground">
            Adjust your monthly challenge orders, Discord/Intercom tickets, and payout queue below
            to estimate labor hours saved, recovered checkouts, and caught payout risk.
          </p>
        </header>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Inputs Panel */}
          <section
            aria-label="Firm volume inputs"
            className="space-y-6 rounded-[20px] border border-border bg-card p-6 md:p-8"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="text-xl font-medium text-foreground">Your Monthly Desk Volume</h2>
              <button
                type="button"
                onClick={() => {
                  setMonthlyOrders(3500);
                  setMonthlyTickets(6500);
                  setMonthlyPayouts(420);
                  setAvgChallengePrice(249);
                  setAvgPayoutValue(1850);
                  setAgentHourlyCost(24);
                  setLeakageCatchRate(3.5);
                }}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-primary"
              >
                Reset defaults
              </button>
            </div>

            <SliderField
              id="roi-orders"
              label="Monthly Challenge Orders"
              valueDisplay={monthlyOrders.toLocaleString()}
              min={200}
              max={20000}
              step={100}
              value={monthlyOrders}
              onChange={setMonthlyOrders}
            />
            <SliderField
              id="roi-tickets"
              label="Monthly Discord & Intercom Tickets"
              valueDisplay={monthlyTickets.toLocaleString()}
              min={300}
              max={30000}
              step={100}
              value={monthlyTickets}
              onChange={setMonthlyTickets}
            />
            <SliderField
              id="roi-payouts"
              label="Monthly Payout Requests"
              valueDisplay={monthlyPayouts.toLocaleString()}
              min={25}
              max={4000}
              step={25}
              value={monthlyPayouts}
              onChange={setMonthlyPayouts}
            />
            <SliderField
              id="roi-price"
              label="Average Challenge Price"
              valueDisplay={usd.format(avgChallengePrice)}
              min={49}
              max={999}
              step={10}
              value={avgChallengePrice}
              onChange={setAvgChallengePrice}
            />
            <SliderField
              id="roi-payout-val"
              label="Average Requested Payout"
              valueDisplay={usd.format(avgPayoutValue)}
              min={300}
              max={8000}
              step={50}
              value={avgPayoutValue}
              onChange={setAvgPayoutValue}
            />
            <SliderField
              id="roi-hourly"
              label="Support & Risk Staff Hourly Cost"
              valueDisplay={`$${agentHourlyCost}/hr`}
              min={10}
              max={75}
              step={1}
              value={agentHourlyCost}
              onChange={setAgentHourlyCost}
            />
            <SliderField
              id="roi-leakage"
              label="Risky Payout / Copy-Trade Catch Rate"
              valueDisplay={`${leakageCatchRate.toFixed(1)}%`}
              min={0.5}
              max={10}
              step={0.5}
              value={leakageCatchRate}
              onChange={setLeakageCatchRate}
            />
          </section>

          {/* Outputs Panel */}
          <section
            aria-label="Projected ROI breakdown"
            className="space-y-5 rounded-[20px] border border-border bg-card p-6 md:p-8 lg:sticky lg:top-24"
          >
            <div className="rounded-[16px] border border-primary/35 bg-primary/10 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
                Projected Monthly Impact
              </p>
              <p className="mt-2 font-display text-4xl font-medium text-foreground tabular-nums md:text-5xl">
                {usd.format(metrics.totalMonthlyImpactUsd)}
                <span className="ml-2 text-lg font-normal text-muted-foreground">/ month</span>
              </p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                Annualized:{" "}
                <span className="text-foreground">{usd.format(metrics.annualImpactUsd)}</span>
              </p>
            </div>

            <div className="divide-y divide-border rounded-[16px] border border-border bg-background/40 px-5">
              <OutputRow
                label="Support & risk hours saved"
                meta={`${metrics.supportHoursSaved} support hrs + ${metrics.payoutAuditHoursSaved} audit hrs`}
                value={`${metrics.totalHoursSaved.toLocaleString()} hrs / mo`}
              />
              <OutputRow
                label="Monthly labor cost saved"
                meta="70% ticket deflection + 80% faster pre-audits"
                value={usd.format(metrics.laborSavingsUsd)}
              />
              <OutputRow
                label="Recovered checkout & reset sales"
                meta={`~${metrics.recoveredOrders} recovered orders at 5% lift`}
                value={usd.format(metrics.recoveredRevenueUsd)}
              />
              <OutputRow
                label="Prevented payout risk leakage"
                meta="Flagged copy-trade & IP overlaps pre-payout"
                value={usd.format(metrics.preventedLeakageUsd)}
              />
            </div>

            <div className="rounded-xl border border-border bg-background/40 p-4 text-[13px] leading-[1.6] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-primary">
                <ShieldCheck className="size-3.5" />
                Conservative formula model
              </span>
              <p className="mt-1.5">
                Assumes 70% automated deflection on routine rule/status tickets (6 min saved), 80%
                pre-audit triage time savings (14 min saved), and 5% recovery on abandoned challenge
                checkouts.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg" className="hero-button flex-1">
                <Link to="/contact" search={{ question: briefQuestion }}>
                  Start project brief
                  <span className="button-arrow">
                    <ArrowUpRight />
                  </span>
                </Link>
              </Button>
              <button
                type="button"
                onClick={copyResults}
                className="inline-flex h-[54px] items-center justify-center gap-2 rounded-md border border-border bg-background/60 px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {copiedSummary ? (
                  <>
                    <Check className="size-3.5 text-primary" />
                    Copied
                  </>
                ) : (
                  "Copy summary"
                )}
              </button>
            </div>
          </section>
        </div>
      </main>
    </GuideShell>
  );
}

function SliderField({
  id,
  label,
  valueDisplay,
  min,
  max,
  step,
  value,
  onChange,
}: {
  id: string;
  label: string;
  valueDisplay: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        <span className="font-mono text-sm font-medium text-primary tabular-nums">
          {valueDisplay}
        </span>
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

function OutputRow({ label, meta, value }: { label: string; meta: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{meta}</p>
      </div>
      <span className="shrink-0 font-display text-lg font-medium text-foreground tabular-nums">
        {value}
      </span>
    </div>
  );
}
