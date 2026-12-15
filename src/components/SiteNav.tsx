import { StockSwitch } from "@/components/swiss/StockSwitch";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Bot,
  Workflow,
  Code2,
  LineChart,
  ShieldCheck,
  Layers,
  Lock,
} from "@/components/icons";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { IndustryMenu } from "@/components/IndustryMenu";
import { useLocation } from "@tanstack/react-router";

const clientLoginUrl = "https://app.imperioautomation.com/login";

const menus: Record<
  string,
  { cols: [string, [string, string, string][]][]; card: [string, string] }
> = {
  Services: {
    cols: [
      [
        "Entry Pilots ($3K+)",
        [
          ["Rulebook Support", "Discord & Intercom for NFP/CPI", "#services"],
          ["Checkout Recovery", "Fast cart & blown-reset pilot", "#services"],
          ["Payout Pre-Audits", "Rule-based IP & drawdown checks", "#services"],
        ],
      ],
      [
        "Core Infrastructure",
        [
          ["Broker & Stack Sync", "MT4/MT5, cTrader & TradeLocker", "#services"],
          ["IB & Affiliate Ops", "Partner KYC & payout tier routing", "#services"],
          ["Integrations", "Isolated trading stack map", "#integrations"],
        ],
      ],
    ],
    card: ["Running a prop firm or desk?", "Drop a brief for a free bottleneck teardown."],
  },
  Work: {
    cols: [
      [
        "Live Architectures",
        [
          ["Payout pre-audit engine", "Rule-based IP & KYC gates", "#work"],
          ["Volatility support desk", "24/7 Discord & live-chat triage", "#work"],
          ["Broker & prop stack", "MT5, cTrader, TradeLocker & CRM", "#integrations"],
        ],
      ],
    ],
    card: ["Built for trading volume", "Scoped around your exact challenge rules."],
  },
  Process: {
    cols: [
      [
        "Delivery Stages",
        [
          ["Discover & map", "Free bottleneck trace & plan", "#process"],
          ["Design", "Rule thresholds & sign-off gates", "#process"],
          ["Build & run", "Weekly slices inside your stack", "#process"],
        ],
      ],
    ],
    card: ["Free stack review", "Send your stack and get a written plan in 24 hours."],
  },
  Engagements: {
    cols: [
      [
        "Start Free or Build",
        [
          ["Automation Teardown", "Free audit & written blueprint", "#engagements"],
          ["Core builds ($3K+ / $4.5K+)", "Fixed-quote production systems", "#engagements"],
          ["Guardrails & IP", "Zero model training & full custody", "#guardrails"],
        ],
      ],
    ],
    card: ["Start with a free teardown", "Get a written blueprint before committing a dollar."],
  },
};
const icons = [Bot, Workflow, Code2, LineChart, ShieldCheck, Layers];

export function SiteNav() {
  const { pathname } = useLocation();
  const homeAnchor = (href: string) => (pathname === "/" ? href : `/${href}`);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMobile(false));
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    if (!mobile) return;
    const sheet = document.querySelector<HTMLElement>(".mobile-sheet");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !sheet) return;
      const items = Array.from(
        sheet.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), input, select, textarea",
        ),
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !sheet.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !sheet.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const m = open ? menus[open] : null;
  const close = () => {
    setOpen(null);
    setMobile(false);
  };

  return (
    <header className="sticky top-0 z-50" onMouseLeave={() => setOpen(null)}>
      <div className="nav-bar">
        <div className="sw-navglass mx-auto grid max-w-[1360px] grid-cols-[minmax(0,1fr)_auto] items-center px-4 lg:grid-cols-[auto_1fr_auto] lg:gap-6 lg:px-[var(--sw-pad)]">
          <a
            href={homeAnchor("#top")}
            aria-label="Imperio Automation home"
            className="flex w-fit min-w-0 shrink-0 items-center gap-2.5 justify-self-start font-display"
          >
            <BrandMark className="size-6 lg:size-7" />
            <span className="sw-wordmark">
              imperio<span className="text-primary">.</span>
            </span>
          </a>

          <nav className="hidden items-center justify-center gap-7 text-[14px] lg:flex xl:gap-8">
            {Object.keys(menus).map((n) => (
              <Button
                variant="link"
                key={n}
                aria-expanded={open === n}
                onMouseEnter={() => setOpen(n)}
                onClick={() => setOpen(open === n ? null : n)}
                className={`h-auto gap-1 p-0 text-[14px] font-medium hover:no-underline ${open === n ? "text-primary" : "text-foreground/85 hover:text-foreground"}`}
              >
                {n}
              </Button>
            ))}
            <Button
              variant="link"
              aria-expanded={open === "Industries"}
              onMouseEnter={() => setOpen("Industries")}
              onClick={() => setOpen(open === "Industries" ? null : "Industries")}
              className={`h-auto gap-1 p-0 text-[14px] font-medium hover:no-underline ${open === "Industries" ? "text-primary" : "text-foreground/85 hover:text-foreground"}`}
            >
              Industries
            </Button>
            <a
              href={homeAnchor("#about")}
              className="whitespace-nowrap font-medium text-foreground/85 transition-colors hover:text-foreground"
            >
              About
            </a>
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-1.5 justify-self-end lg:gap-2.5">
            <StockSwitch />
            <a
              href={clientLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Client Login, opens in a new tab"
              className="sw-mobile-login inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap px-3 text-[13px] font-medium lg:hidden"
            >
              Login
              <ArrowUpRight className="size-3.5" />
            </a>
            <a
              className="sw-btn sw-line sw-btn-sm hidden lg:inline-flex"
              href={clientLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Client Login, opens in a new tab"
            >
              <Lock className="size-3.5 text-primary" />
              Client Login
              <ArrowUpRight className="sw-arr size-3.5" />
            </a>
            <a className="sw-btn sw-solid sw-btn-sm hidden lg:inline-flex" href="/contact">
              Contact us <ArrowUpRight className="sw-arr size-3.5" />
            </a>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={mobile}
              onClick={() => setMobile(true)}
              className="sw-burger flex size-11 shrink-0 flex-col items-center justify-center gap-1.5 lg:hidden"
            >
              <span className="h-[1.5px] w-4 bg-current" />
              <span className="h-[1.5px] w-4 bg-current" />
            </button>
          </div>
        </div>
        <span className="scroll-filament" aria-hidden="true" />
      </div>

      {/* Desktop mega panel */}
      <div
        className={`absolute inset-x-0 top-full hidden lg:block ${m || open === "Industries" ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`nav-panel max-h-[calc(100dvh-100px)] overflow-y-auto border-b border-border ${m || open === "Industries" ? "is-open" : ""}`}
        >
          {open === "Industries" && <IndustryMenu onSelect={close} />}
          {m && (
            <div
              key={open}
              className="mx-auto grid max-w-[1360px] grid-cols-[1fr_380px] gap-8 px-[var(--sw-pad)] py-10"
            >
              <div className={`grid gap-10 ${m.cols.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                {m.cols.map(([h, items], ci) => (
                  <div key={h}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {h}
                    </p>
                    <div className="mt-4 space-y-1">
                      {items.map(([t, d, href], i) => {
                        const I = icons[(ci * 3 + i) % icons.length] ?? Bot;
                        return (
                          <a
                            key={t}
                            href={homeAnchor(href)}
                            onClick={close}
                            className="nav-item group -mx-2 flex items-center gap-3.5 px-2 py-2.5 transition-colors hover:bg-muted/40"
                            style={{ "--d": `${(ci * 3 + i) * 45}ms` } as React.CSSProperties}
                          >
                            <span className="icon-tile grid size-9 shrink-0 place-items-center">
                              <I className="size-[18px]" />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-medium">{t}</span>
                              <span className="block truncate text-[13px] text-muted-foreground">
                                {d}
                              </span>
                            </span>
                            <ArrowUpRight className="ml-auto size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <a
                href="/contact"
                onClick={close}
                className="group relative flex flex-col justify-end overflow-hidden border border-primary/80 bg-[#070707] p-6 text-[#efefec] transition-colors hover:border-primary"
              >
                <p className="relative font-display text-2xl font-bold leading-tight text-[#efefec]">
                  {m.card[0]}
                </p>
                <p className="relative mt-2 text-sm text-[#efefec]/75">{m.card[1]}</p>
                <span className="relative mt-6 inline-flex items-center gap-2 self-start bg-[#ff5700] px-4 py-2 text-sm font-medium text-[#0d0d0d] transition group-hover:bg-[#efefec]">
                  Discuss your challenge <ArrowUpRight className="size-4" />
                </span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Full-viewport Swiss mobile sheet */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${mobile ? "" : "pointer-events-none"}`}>
        <div
          onClick={close}
          className={`absolute inset-0 bg-background/70 transition-opacity duration-400 ${mobile ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`mobile-sheet absolute inset-0 flex flex-col overflow-y-auto transition-all duration-400 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${mobile ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}`}
        >
          <div className="flex items-center justify-between border-b border-[var(--sw-rule)] pb-4">
            <span className="flex min-w-0 items-center gap-2.5 font-display">
              <BrandMark className="size-6" />
              <span className="sw-wordmark">
                imperio<span className="text-primary">.</span>
              </span>
            </span>
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="sw-burger relative flex size-11 items-center justify-center"
            >
              <span className="absolute h-[1.5px] w-4 rotate-45 bg-current" />
              <span className="absolute h-[1.5px] w-4 -rotate-45 bg-current" />
            </button>
          </div>
          <nav className="mt-2">
            {(
              [
                ["Services", "Entry pilots ($3K+) & core ops"],
                ["Work", "Payout & support blueprints"],
                ["Process", "4-stage delivery cadence"],
                ["Engagements", "Free teardown & fixed builds"],
              ] as const
            ).map(([n, sub], i) => (
              <a
                key={n}
                href={homeAnchor(menus[n]?.cols[0]?.[1][0]?.[2] ?? "#contact")}
                onClick={close}
                className="flex items-center justify-between border-b border-[var(--sw-rule)] py-3.5"
              >
                <span className="min-w-0">
                  <span className="block font-display text-[26px] font-bold leading-none tracking-[-0.03em]">
                    {n}
                  </span>
                  <span className="mt-1.5 block text-[13px] text-muted-foreground">{sub}</span>
                </span>
                <span className="font-mono text-[12px] text-primary">0{i + 1}</span>
              </a>
            ))}
            <button
              type="button"
              aria-expanded={open === "Industries"}
              onClick={() => setOpen(open === "Industries" ? null : "Industries")}
              className="flex min-h-[56px] w-full items-center justify-between border-b border-[var(--sw-rule)] py-3.5 text-left"
            >
              <span>
                <span className="block font-display text-[26px] font-bold leading-none tracking-[-0.03em]">
                  Industries
                </span>
                <span className="mt-1.5 block text-[13px] text-muted-foreground">
                  Prop firms, brokers &amp; fintechs
                </span>
              </span>
              <ChevronDown
                className={`size-5 text-primary transition-transform ${open === "Industries" ? "rotate-180" : ""}`}
              />
            </button>
            {mobile && open === "Industries" && <IndustryMenu onSelect={close} mobile />}
          </nav>

          <div className="mt-5 grid grid-cols-2 gap-2.5 text-[13px]">
            <a
              href={homeAnchor("#about")}
              onClick={close}
              className="sw-btn sw-line sw-btn-sm justify-center"
            >
              About Imperio
            </a>
            <a href="/integrations" onClick={close} className="sw-btn sw-line sw-btn-sm justify-center">
              Impl. guides
            </a>
          </div>

          <div className="mt-auto space-y-2.5 pt-6">
            <a
              href="/contact"
              onClick={close}
              className="sw-btn sw-solid sw-btn-lg w-full justify-between"
            >
              Get my free teardown <ArrowUpRight className="sw-arr size-4" />
            </a>
            <a
              href={clientLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Client Login, opens in a new tab"
              onClick={close}
              className="sw-btn sw-line sw-btn-lg w-full justify-between"
            >
              <span className="flex items-center gap-2">
                <Lock className="size-3.5 text-primary" />
                Client Login
              </span>
              <ArrowUpRight className="sw-arr size-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
