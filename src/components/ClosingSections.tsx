import { useState, type FormEvent } from "react";
import { ChevronDown, ArrowRight, ArrowUpRight, Check, Lock } from "@/components/icons";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { scopingAnswer } from "@/content/engagement-pricing";

/* ---------- FAQ ---------- */
export const homeFaqs = [
  [
    "What does Imperio Automation build?",
    "We build private AI infrastructure for prop trading firms, brokerages, and fintechs. That covers Discord and Intercom support, automated payout pre-audits, checkout recovery, and IB onboarding.",
  ],
  [
    "Which trading platforms do you integrate?",
    "We build directly around MT4/MT5, cTrader, TradeLocker, and custom prop dashboards alongside Discord, Intercom, Sumsub KYC, Stripe, and your CRM.",
  ],
  ["How do you scope and price projects?", scopingAnswer],
  [
    "How do you keep trader and firm data private?",
    "Deployment and access controls are agreed for your client-owned infrastructure. Before sending data to any model provider, we review its retention and training terms. External tools still follow their own contracts.",
  ],
  [
    "How do systems hold up during NFP and CPI spikes?",
    "Ingestion and support queues are built for sudden traffic bursts, with rate-limit protection and instant handoff to human staff for complex trade or slippage disputes.",
  ],
  [
    "Who owns the code and workflows?",
    "You do. Every line of code, workflow, rule spec, and guide is handed straight into your own company accounts.",
  ],
] as const;

export function FaqSection() {
  const [open, setOpen] = useState<number[]>([0]);
  const [question, setQuestion] = useState("");
  const navigate = useNavigate();

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    void navigate({ to: "/contact", search: { question: trimmed } });
  }

  return (
    <section
      id="faq"
      className="mx-auto grid max-w-[1300px] gap-12 px-5 py-16 md:px-6 md:py-28 lg:grid-cols-[1fr_1.35fr] lg:gap-16"
    >
      <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">FAQs</p>
        <h2 className="mt-5 text-[40px] font-medium md:text-[48px]">
          Straight questions, straight answers.
        </h2>
        <p className="mt-5 max-w-md text-[16px] leading-[1.6] text-muted-foreground">
          Scope, trading platforms, data privacy, and ownership, all covered. Have another question?
          Add it below and leave your contact details on the next page.
        </p>
        <form
          onSubmit={submitQuestion}
          className="mt-8 grid max-w-md grid-cols-[minmax(0,1fr)_auto] items-center rounded-xl border border-border bg-card p-1.5 pl-4 focus-within:border-foreground/30"
        >
          <input
            value={question}
            onChange={(event) => {
              setQuestion(event.target.value);
            }}
            maxLength={400}
            required
            aria-label="Ask Imperio a question"
            placeholder="Ask anything else…"
            className="min-w-0 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
          />
          <Button type="submit" size="icon" variant="secondary" aria-label="Continue with question">
            <ArrowRight className="size-4" />
          </Button>
        </form>
      </div>
      <div className="border-t border-border">
        {homeFaqs.map(([q, a], i) => {
          const on = open.includes(i);
          return (
            <div key={q} className="border-b border-border">
              <button
                onClick={() => setOpen(on ? open.filter((x) => x !== i) : [...open, i])}
                className="flex w-full items-center justify-between py-6 text-left text-[18px] font-medium"
              >
                {q}
                <ChevronDown
                  className={`size-4 shrink-0 transition-transform duration-500 ${on ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <p className="overflow-hidden pr-10 text-[16px] leading-[1.65] text-muted-foreground">
                  <span className="block pb-7">{a}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Async Project Brief Banner ---------- */
export function Booking() {
  return (
    <section id="contact" className="sw-arch-cta text-foreground">
      <div className="ac-grid" aria-hidden="true">
        <i className="ac-rule ac-rule-top" />
        <span className="ac-col" />
        <span className="ac-col" />
        <span className="ac-col" />
        <span className="ac-col" />
        <i className="ac-rule ac-rule-bottom" />
        <b className="ac-x" style={{ left: "25%", top: "0" }} />
        <b className="ac-x" style={{ left: "50%", top: "0" }} />
        <b className="ac-x" style={{ left: "75%", top: "0" }} />
        <b className="ac-x" style={{ left: "25%", top: "100%" }} />
        <b className="ac-x" style={{ left: "50%", top: "100%" }} />
        <b className="ac-x" style={{ left: "75%", top: "100%" }} />
      </div>
      <div className="ac-inner">
        <div className="ac-left">
          <p className="eyebrow">Free teardown &amp; scope</p>
          <h2>Ready to automate your trading desk?</h2>
        </div>
        <div className="ac-right">
          <p className="ac-lead">
            Drop a message with your stack and main bottleneck. Your discovery teardown is free. We
            deliver a written plan and fixed build quote before work begins.
          </p>
          <div className="ac-tags">
            <span>
              <span className="sw-sq" aria-hidden="true" />
              Free discovery teardown
            </span>
            <span>Fixed quote upfront</span>
            <span>Deterministic risk rules</span>
          </div>
          <div className="ac-cta">
            <a className="sw-btn sw-solid sw-btn-lg" href="/contact">
              Get my free teardown <ArrowUpRight className="sw-arr size-4" />
            </a>
            <span className="ac-reply">Reply via email, WhatsApp, or Telegram</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
const cols: [string, string[]][] = [
  [
    "Services",
    [
      "Trader Support",
      "Payout Pre-Audits",
      "Checkout Recovery",
      "IB & Affiliate Ops",
      "Broker & Stack Sync",
      "Care & Monitoring",
    ],
  ],
  [
    "Solutions",
    ["Prop firms", "Crypto brokerages", "Fintech ops", "Payout audits", "Trader support"],
  ],
  ["Resources", ["Work", "Guardrails", "Start project brief", "FAQ"]],
  ["Company", ["About", "Engagements", "Process", "Client Login", "Contact"]],
];
export function MegaFooter() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  return (
    <footer id="about" className="ink bg-background text-foreground">
      <div className="mx-auto max-w-[1300px] px-5 pt-16 pb-10 md:px-6 md:pt-20">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="flex items-center gap-3 font-['Funnel_Display'] text-3xl font-semibold sw-footmark">
              <BrandMark className="size-9" />
              <span className="sw-wordmark">
                imperio<span className="text-primary">.</span>
              </span>
            </p>
            <p className="mt-4 max-w-md text-[16px] leading-[1.6] text-muted-foreground">
              Imperio is a Private AI Infrastructure Partner for high-volume prop trading firms,
              brokerages, and fintechs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="studio" size="lg" className="h-12 gap-2.5 px-5">
              <a
                href="https://app.imperioautomation.com/login"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Lock className="size-4 text-primary" />
                Client Login
                <ArrowUpRight className="size-4 text-muted-foreground" />
              </a>
            </Button>
            <Button asChild size="lg" className="h-12">
              <a href="/contact">
                Get my free teardown <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-[1.3fr_repeat(4,1fr)] md:gap-12">
          <div className="space-y-8 text-[15px]">
            <div className="flex flex-wrap gap-2">
              {["You own the code", "Vendor terms reviewed"].map((b) => (
                <span
                  key={b}
                  className="rounded-lg border border-border bg-card px-4 py-2.5 font-medium"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
          {cols.map(([h, ls]) => (
            <div key={h} data-foot-col={h}>
              <p className="font-medium">{h}</p>
              <ul className="mt-5 space-y-3 text-[15px] text-muted-foreground">
                {ls.map((l) => {
                  const target = linkFor(l, path);
                  const isExternal = target.startsWith("http");
                  return (
                    <li key={l}>
                      <a
                        href={target}
                        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="transition-colors hover:text-foreground"
                      >
                        {l}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-border pt-8 text-[13px] text-muted-foreground md:mt-20">
          <span>© 2026 Imperio Automation. All rights reserved.</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2.5">
            <a
              href="https://app.imperioautomation.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              Client Login
            </a>
            <Link to="/integrations" className="hover:text-foreground">
              Implementation guides
            </Link>
            <Link to="/contact" className="hover:text-foreground">
              Contact
            </Link>
            <Link to="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-foreground">
              Terms
            </Link>
            <a href={path === "/" ? "#top" : "/#top"}>Back to top</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function linkFor(l: string, path: string) {
  const m: Record<string, string> = {
    "Trader Support": "/integrations/discord-support-desks-nfp-cpi",
    "Payout Pre-Audits": "/integrations/payout-risk-audit-teams-automation",
    "Checkout Recovery": "/integrations/checkout-recovery-ops-abandoned-challenges",
    "IB & Affiliate Ops": "/integrations/affiliate-ib-networks-tier-routing",
    "Broker & Stack Sync": "/integrations/mt4-mt5-infrastructure-bridge",
    "Care & Monitoring": "#services",
    Work: "#work",
    Guardrails: "#guardrails",
    Engagements: "#engagements",
    Process: "#process",
    FAQ: "#faq",
    "Client Login": "https://app.imperioautomation.com/login",
    Contact: "/contact",
    "Start project brief": "/contact",
    About: "#about",
    "Prop firms": "/integrations/cfd-prop-firms-payout-audit",
    "Crypto brokerages": "/integrations/crypto-perpetual-exchanges-support-triage",
    "Fintech ops": "/integrations/high-risk-payment-gateways-recovery",
    "Payout audits": "/integrations/payout-risk-audit-teams-automation",
    "Trader support": "/integrations/discord-support-desks-nfp-cpi",
  };
  const target = m[l] ?? "#services";
  return target.startsWith("#") && path !== "/" ? `/${target}` : target;
}
