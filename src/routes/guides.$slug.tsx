import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { GuideShell } from "@/components/GuidePages";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check, Lock, ShieldCheck } from "@/components/icons";
import {
  engineeringGuideHead,
  engineeringGuides,
  findEngineeringGuide,
} from "@/content/engineering-hub";

export const Route = createFileRoute("/guides/$slug")({
  staticData: { sitemap: true },
  beforeLoad: ({ params }) => {
    const guide = findEngineeringGuide(params.slug);
    if (!guide) throw notFound();
  },
  head: ({ params }) => {
    const guide = findEngineeringGuide(params.slug);
    return guide
      ? engineeringGuideHead(guide)
      : {
          meta: [
            { title: "Blueprint Not Found | Imperio Automation" },
            { name: "robots", content: "noindex" },
          ],
        };
  },
  component: EngineeringGuidePage,
  notFoundComponent: () => (
    <GuideShell>
      <main className="mx-auto max-w-3xl px-5 py-24">
        <h1 className="text-4xl font-medium">Blueprint not found</h1>
        <p className="mt-4 text-muted-foreground">
          Return to the Engineering Hub to browse all active prop firm and brokerage blueprints.
        </p>
        <Button asChild className="mt-8">
          <Link to="/guides">Back to Engineering Hub</Link>
        </Button>
      </main>
    </GuideShell>
  ),
});

function EngineeringGuidePage() {
  const { slug } = Route.useParams();
  const guide = findEngineeringGuide(slug);
  const [copiedInput, setCopiedInput] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);

  if (!guide) return null;

  const inputJson = JSON.stringify(guide.webhookPayload, null, 2);
  const outputJson = JSON.stringify(guide.responsePayload, null, 2);

  const relatedGuides = guide.relatedSlugs
    .map((relSlug) => engineeringGuides.find((item) => item.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const copyText = async (text: string, setFlag: (value: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setFlag(true);
      setTimeout(() => setFlag(false), 2000);
    } catch {
      setFlag(false);
    }
  };

  return (
    <GuideShell>
      <main className="mx-auto max-w-[1200px] px-5 pt-12 pb-20 md:px-6 md:pt-20">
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
            {guide.category}
          </span>
        </nav>

        <header className="mt-8 border-b border-border pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="uppercase tracking-[0.14em] text-primary">
              {String(guide.number).padStart(2, "0")} / {guide.eyebrow}
            </span>
            <span aria-hidden="true">·</span>
            <span>{guide.latencyTarget}</span>
            <span aria-hidden="true">·</span>
            <span>{guide.platformTags.join(" / ")}</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-medium leading-[1.1] md:text-5xl">
            {guide.h1}
          </h1>
        </header>

        {/* 1. Direct-Answer AI Search Summary Box */}
        <section
          aria-label="Direct answer summary"
          className="mt-10 rounded-[18px] border border-border bg-card p-6 md:p-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
            Direct Answer · Architecture Overview
          </p>
          <p className="mt-3 text-[17px] leading-[1.7] text-foreground">{guide.aiSummary}</p>
        </section>

        {/* 2. Deployment & ROI Benchmarks */}
        <section className="mt-10" aria-labelledby="benchmarks-heading">
          <h2 id="benchmarks-heading" className="sr-only">
            Deployment and ROI Benchmarks
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {guide.benchmarks.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col justify-between rounded-[16px] border border-border bg-card p-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-3 font-display text-2xl font-medium text-foreground tabular-nums md:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-2.5 text-[13px] leading-[1.55] text-muted-foreground">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Operational Failure Modes */}
        <section className="mt-16" aria-labelledby="failure-modes-heading">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
            Why naive stacks break
          </p>
          <h2 id="failure-modes-heading" className="mt-2 text-2xl font-medium md:text-3xl">
            Operational Failure Modes Under Real Trading Volume
          </h2>
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {guide.failureModes.map((mode, idx) => (
              <article
                key={mode.title}
                className="flex flex-col justify-between rounded-[18px] border border-border bg-card p-6"
              >
                <div>
                  <span className="font-mono text-xs text-primary">
                    0{idx + 1} · Failure Pattern
                  </span>
                  <h3 className="mt-3 text-lg font-medium leading-snug text-foreground">
                    {mode.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
                    {mode.mechanism}
                  </p>
                </div>
                <div className="mt-5 border-t border-border pt-4 text-[13px] leading-[1.55] text-foreground">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-primary">
                    Desk impact:{" "}
                  </span>
                  {mode.impact}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Deep System Architecture & Data Flow (4 Stages) */}
        <section className="mt-16" aria-labelledby="architecture-heading">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
            System specification
          </p>
          <h2 id="architecture-heading" className="mt-2 text-2xl font-medium md:text-3xl">
            Deep System Architecture &amp; Data Flow
          </h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {guide.architectureStages.map((stage) => (
              <article
                key={stage.step}
                className="flex flex-col justify-between rounded-[18px] border border-border bg-card p-6 md:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="uppercase tracking-[0.14em] text-primary">
                      Stage {stage.step} · {stage.stageName}
                    </span>
                    <span className="text-muted-foreground tabular-nums">{stage.slaTarget}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-medium text-foreground">{stage.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">
                    {stage.detail}
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-4 font-mono text-[11px] text-foreground">
                  Contract: <span className="text-primary">{stage.outputContract}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Production Webhook & Response JSON Payloads */}
        <section className="mt-16" aria-labelledby="webhook-heading">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
            Production schemas
          </p>
          <h2 id="webhook-heading" className="mt-2 text-2xl font-medium md:text-3xl">
            {guide.webhookTitle}
          </h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="overflow-hidden rounded-[18px] border border-border bg-card">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary">
                    Inbound Webhook Payload
                  </p>
                  <p className="truncate font-mono text-[11px] text-muted-foreground">
                    {guide.webhookEndpoint}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(inputJson, setCopiedInput)}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {copiedInput ? (
                    <>
                      <Check className="size-3.5 text-primary" />
                      Copied
                    </>
                  ) : (
                    "Copy JSON"
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-[1.68] text-foreground">
                <code>{inputJson}</code>
              </pre>
            </div>

            <div className="overflow-hidden rounded-[18px] border border-border bg-card">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary">
                    Deterministic Output Contract
                  </p>
                  <p className="truncate font-mono text-[11px] text-muted-foreground">
                    {guide.responseEndpoint}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(outputJson, setCopiedOutput)}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {copiedOutput ? (
                    <>
                      <Check className="size-3.5 text-primary" />
                      Copied
                    </>
                  ) : (
                    "Copy JSON"
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-[1.68] text-foreground">
                <code>{outputJson}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* 6. Edge-Case & Guardrail Matrix */}
        <section className="mt-16" aria-labelledby="edge-case-heading">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
            Production resilience
          </p>
          <h2 id="edge-case-heading" className="mt-2 text-2xl font-medium md:text-3xl">
            Edge-Case &amp; Guardrail Matrix
          </h2>
          <div className="mt-6 overflow-x-auto rounded-[18px] border border-border bg-card">
            <table className="w-full min-w-[760px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-primary">
                  <th className="px-5 py-4 font-normal">Scenario</th>
                  <th className="px-5 py-4 font-normal">Detection Signal</th>
                  <th className="px-5 py-4 font-normal">Deterministic Handler</th>
                  <th className="px-5 py-4 font-normal">Escalation Path</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {guide.edgeCaseMatrix.map((row) => (
                  <tr key={row.scenario} className="align-top">
                    <td className="px-5 py-4 font-medium text-foreground">{row.scenario}</td>
                    <td className="px-5 py-4 text-muted-foreground">{row.signal}</td>
                    <td className="px-5 py-4 text-muted-foreground">{row.handler}</td>
                    <td className="px-5 py-4 text-foreground">{row.escalation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. Isolated VPC Security Notes */}
        <section className="mt-16" aria-labelledby="security-heading">
          <div className="rounded-[18px] border border-border bg-card p-7 md:p-9">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
              <Lock className="size-4" />
              Isolated VPC Security &amp; Custody
            </div>
            <h2 id="security-heading" className="mt-3 text-2xl font-medium">
              Zero third-party training. Full custody inside your private stack.
            </h2>
            <ul className="mt-6 space-y-4">
              {guide.securityNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-[15px] leading-[1.65] text-muted-foreground"
                >
                  <ShieldCheck className="mt-1 size-4 shrink-0 text-primary" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Expanded Technical FAQ (5 detailed Q&As matching JSON-LD FAQPage) */}
        <section className="mt-16" aria-labelledby="guide-faq-heading">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
            Technical FAQ
          </p>
          <h2 id="guide-faq-heading" className="mt-2 text-2xl font-medium md:text-3xl">
            Engineering &amp; Compliance Questions
          </h2>
          <div className="mt-7 divide-y divide-border rounded-[18px] border border-border bg-card">
            {guide.faqs.map((faq, idx) => (
              <div key={faq.question} className="p-6 md:p-7">
                <h3 className="text-lg font-medium text-foreground">
                  <span className="mr-3 font-mono text-xs text-primary">0{idx + 1}</span>
                  {faq.question}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Related Blueprints & Direct Brief CTA */}
        <section className="mt-16 grid gap-5 lg:grid-cols-2">
          <div className="rounded-[18px] border border-border bg-card p-6 md:p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
              Related Blueprints
            </p>
            <div className="mt-4 divide-y divide-border">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  to="/guides/$slug"
                  params={{ slug: rel.slug }}
                  className="group flex items-center justify-between gap-4 py-4 text-[15px]"
                >
                  <span className="font-medium text-foreground transition-colors group-hover:text-primary">
                    {rel.h1}
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-primary" />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[18px] border border-border bg-card p-6 md:p-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
                Deploy inside your VPC
              </p>
              <h2 className="mt-3 text-2xl font-medium text-foreground">
                Get a written architecture plan and fixed quote in 24 hours.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
                No sales calls required. Send your platform stack, risk thresholds, and main support
                bottleneck directly to our engineering lead.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="hero-button">
                <Link to="/contact" search={{ question: `Interested in blueprint: ${guide.h1}` }}>
                  Start project brief
                  <span className="button-arrow">
                    <ArrowUpRight />
                  </span>
                </Link>
              </Button>
              <Button asChild variant="studio" size="lg" className="h-[54px]">
                <Link to="/tools/payout-risk-simulator">Try Risk Simulator</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </GuideShell>
  );
}
