import { ShieldCheck, Gauge, GitBranch, Lock, ArrowUpRight } from "@/components/icons";
import { engagementPricing } from "@/content/engagement-pricing";

const tiers = [
  [
    "Automation Teardown",
    "Free bottleneck audit before you spend a dollar.",
    ["Free payout & ticket audit", "Platform & risk blueprint", "Fixed delivery quote"],
  ],
  [
    "Core System Build",
    "Production workflows shipped inside your servers.",
    [
      "MT5 / cTrader / TradeLocker sync",
      "Rulebook support, recovery, or payout gates",
      "Full code & repo handover",
    ],
  ],
  [
    "Infrastructure Partner",
    "Dedicated engineering as your trading volume scales.",
    [
      "Priority build queue & monitoring",
      "Fast rule updates when plans change",
      "Direct Slack & weekly reviews",
    ],
  ],
] as const;

const guards = [
  {
    Icon: ShieldCheck,
    word: "Code",
    code: "01",
    kind: "heat",
    t: "We never let AI guess payout math",
    d: "Drawdown math, IP correlation, copy-trading detection, and payout eligibility stay in strict, rule-based code, never LLM guesswork. AI handles trader support words, while flagged withdrawals pause for your risk lead.",
  },
  {
    Icon: Gauge,
    word: "Logged",
    code: "02",
    kind: "cold",
    t: "Full audit logs",
    d: "Every payout check, rule lookup, and Discord ticket reply is logged inside your database.",
  },
  {
    Icon: GitBranch,
    word: "Reversible",
    code: "03",
    kind: "rest",
    t: "Safe rollbacks",
    d: "Schema checks and versioned releases, with rollback steps agreed for your trading stack.",
  },
  {
    Icon: Lock,
    word: "Private",
    code: "04",
    kind: "cold",
    t: "Model privacy controls",
    d: "Client-owned infrastructure. Provider retention and training terms are reviewed before any trader data is sent.",
  },
] as const;

const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

export function PremiumSections() {
  const teardown = engagementPricing.teardown as number;
  const prices = [
    { big: teardown === 0 ? "Free" : fmt(teardown), small: "" },
    {
      big: `${fmt(engagementPricing.pilotFrom)}+`,
      small: `/ ${fmt(engagementPricing.agentFrom)}+ builds`,
    },
    { big: fmt(engagementPricing.careMonthlyFrom), small: "/mo", pre: "Care from" },
  ] as const;
  const notes = [
    "Drop a message with your stack. We audit your bottlenecks and send a written blueprint with zero upfront fee.",
    `Entry pilots from ${fmt(engagementPricing.pilotFrom)}+. Custom AI agents from ${fmt(engagementPricing.agentFrom)}+. Complex integrations are fixed-quote.`,
    "Monitoring coverage and response times agreed in writing.",
  ];

  return (
    <>
      {/* Guardrails */}
      <section id="guardrails" className="sw-guard">
        <div className="sw-shead">
          <p className="eyebrow">Guardrails</p>
          <h2 data-reveal>Private by design. Deterministic by rule.</h2>
          <p>
            Code decides the math. Your risk lead decides the edge cases. AI only handles the words
            in between.
          </p>
        </div>
        <div className="sw-rooms">
          {guards.map(({ Icon, word, code, kind, t, d }) => (
            <article key={t} className="sw-room" data-reveal>
              <div className="sw-room-plate" data-kind={kind}>
                <span className="sw-room-code font-mono">{code}</span>
                <span className="sw-room-word">{word}</span>
                <Icon className="sw-room-icon" aria-hidden="true" />
              </div>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
        <div className="sw-own" data-reveal>
          <p className="sw-own-title">100% code and IP ownership.</p>
          <p className="sw-own-text">
            All code, workflows, rule specs, and documentation live directly in your own company
            accounts.
          </p>
          <div className="sw-own-dots" aria-hidden="true" />
        </div>
      </section>

      {/* Engagements */}
      <section id="engagements" className="sw-eng-sec">
        <div className="sw-ptop">
          <div>
            <p className="eyebrow">Engagements</p>
            <h2 data-reveal>Start free. Scale when proven.</h2>
          </div>
          <a className="sw-btn sw-line" href="/contact">
            Not sure where to start? Talk to us <span className="sw-arr">→</span>
          </a>
        </div>
        <div className="sw-plans">
          {tiers.map(([n, d, f], i) => {
            const p = prices[i]!;
            const featured = i === 1;
            return (
              <article key={n} className="sw-plan" data-feat={featured || undefined}>
                <div className="sw-plan-top">
                  <h3>{n}</h3>
                  {featured ? <span className="sw-plan-kicker font-mono">Core build</span> : null}
                </div>
                <div className="sw-pprice">
                  {"pre" in p ? <em>{p.pre}</em> : null}
                  <b>{p.big}</b>
                  {p.small ? <span>{p.small}</span> : null}
                </div>
                <p className="sw-pnote">{d}</p>
                <p className="sw-pdetail">{notes[i]}</p>
                <ul>
                  {f.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <a
                  className={`sw-btn ${featured ? "sw-solid sw-on-accent" : "sw-line"}`}
                  href={`/contact?scope=${i === 0 ? "teardown" : featured ? "core-build" : "retainer"}`}
                >
                  {i === 0 ? "Get my free teardown" : "Start project brief"}
                  <ArrowUpRight className="sw-arr size-4" />
                </a>
                {featured ? <div className="sw-plan-dots" aria-hidden="true" /> : null}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
