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
  // Focus trap: while the mobile sheet is open, Tab and Shift+Tab stay inside it
  useEffect(() => {
    if (!mobile) return;
    const sheet = document.querySelector<HTMLElement>(".mobile-sheet");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !sheet) return;
      const items = Array.from(
        sheet.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, select, textarea"),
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
      <div className="nav-bar border-b border-border backdrop-blur-xl">
        <div className="relative isolate">
          <div className="sw-navglass mx-auto grid max-w-[1300px] grid-cols-[minmax(0,1fr)_auto] items-center px-4 py-2.5 lg:grid-cols-[auto_1fr_auto] lg:gap-4 lg:px-6 lg:py-3 xl:gap-6">
            <a
              href={homeAnchor("#top")}
              aria-label="Imperio Automation home"
              className="flex w-fit min-w-0 shrink-0 items-center gap-2 justify-self-start font-['Funnel_Display'] text-[18px] font-semibold lg:gap-2.5 lg:text-xl"
            >
              <BrandMark className="size-6 lg:size-7" />
              <span className="sw-wordmark">
                imperio<span className="text-primary">.</span>
              </span>
            </a>
            <nav className="hidden items-center justify-end gap-6 justify-self-end pr-6 text-[14px] lg:flex xl:gap-7 xl:text-[15px]">
              {Object.keys(menus).map((n) => (
                <Button
                  variant="link"
                  key={n}
                  aria-expanded={open === n}
                  onMouseEnter={() => setOpen(n)}
                  onClick={() => setOpen(open === n ? null : n)}
                  className={`h-auto gap-1 p-0 text-[14px] font-normal hover:no-underline xl:text-[15px] ${open === n ? "text-primary" : "text-foreground/80 hover:text-foreground"}`}
                >
                  {n}
                </Button>
              ))}
              <Button
                variant="link"
                aria-expanded={open === "Industries"}
                onMouseEnter={() => setOpen("Industries")}
                onClick={() => setOpen(open === "Industries" ? null : "Industries")}
                className={`h-auto gap-1 p-0 text-[14px] font-normal hover:no-underline xl:text-[15px] ${open === "Industries" ? "text-primary" : "text-foreground/80 hover:text-foreground"}`}
              >
                Industries
              </Button>
              <a
                href={homeAnchor("#about")}
                className="whitespace-nowrap text-foreground/80 transition-colors hover:text-foreground"
              >
                About
              </a>
            </nav>
            <div className="flex shrink-0 items-center justify-end gap-2 justify-self-end lg:gap-2.5 xl:gap-3">
              <StockSwitch />
              <a
                href={clientLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Client Login, opens in a new tab"
                className="sw-mobile-login rounded-full inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap px-3 text-[12px] font-medium lg:hidden"
              >
                Client Login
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
              <Button
                variant="studio"
                size="icon"
                aria-label="Menu"
                onClick={() => setMobile(true)}
                className="flex size-9 shrink-0 flex-col gap-1.5 lg:hidden"
              >
                <span className="h-px w-4 bg-foreground" />
                <span className="h-px w-4 bg-foreground" />
              </Button>
            </div>
          </div>
        </div>
        <span className="scroll-filament" aria-hidden="true" />
      </div>

      {/* Desktop mega panel */}
      <div
        className={`absolute inset-x-0 top-full hidden lg:block ${m || open === "Industries" ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`nav-panel max-h-[calc(100dvh-110px)] overflow-y-auto border-b border-border bg-background/95 shadow-[0_40px_80px_-40px_rgb(0_0_0/.8)] backdrop-blur-2xl ${m || open === "Industries" ? "is-open" : ""}`}
        >
          {open === "Industries" && <IndustryMenu onSelect={close} />}
          {m && (
            <div
              key={open}
              className="mx-auto grid max-w-[1300px] grid-cols-[1fr_380px] gap-8 px-6 py-10"
            >
              <div className={`grid gap-10 ${m.cols.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                {m.cols.map(([h, items], ci) => (
                  <div key={h}>
                    <p className="text-[13px] text-muted-foreground">{h}</p>
                    <div className="mt-4 space-y-1">
                      {items.map(([t, d, href], i) => {
                        const I = icons[(ci * 3 + i) % icons.length] ?? Bot;
                        return (
                          <a
                            key={t}
                            href={homeAnchor(href)}
                            onClick={close}
                            className="nav-item group -mx-2 flex items-center gap-3.5 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/60"
                            style={{ "--d": `${(ci * 3 + i) * 45}ms` } as React.CSSProperties}
                          >
                            <span
                              className="icon-tile grid size-9 shrink-0 place-items-center rounded-[9px]"
                              style={
                                {
                                  "--h": `${[28, 350, 45, 15, 330, 60][(ci * 3 + i) % 6]}`,
                                } as React.CSSProperties
                              }
                            >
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
                className="group relative flex flex-col justify-end overflow-hidden rounded-[14px] bg-[#111111] p-6 text-white"
                style={{ boxShadow: "inset 0 0 0 1px #FF5500", backgroundColor: "#111111" }}
              >
                <p className="relative font-['Funnel_Display'] text-2xl font-medium leading-tight text-white">
                  {m.card[0]}
                </p>
                <p className="relative mt-2 text-sm text-white/70">{m.card[1]}</p>
                <span className="relative mt-6 inline-flex items-center gap-1 self-start rounded-md bg-white px-4 py-2 text-sm font-medium text-black transition group-hover:bg-white/90">
                  Discuss your challenge <ArrowUpRight className="size-4" />
                </span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Mobile sheet */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${mobile ? "" : "pointer-events-none"}`}>
        <div
          onClick={close}
          className={`absolute inset-0 bg-background/60 backdrop-blur-md transition-opacity duration-500 ${mobile ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`mobile-sheet absolute inset-x-3 top-3 max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[18px] border border-border bg-card p-4 shadow-2xl transition-all duration-500 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] ${mobile ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"}`}
        >
          <div className="flex items-center justify-between border-b border-border/70 pb-3.5">
            <span className="flex min-w-0 items-center gap-2 font-['Funnel_Display'] text-[18px] font-semibold">
              <BrandMark className="size-6" />
              <span className="sw-wordmark">
                imperio<span className="text-primary">.</span>
              </span>
            </span>
            <Button
              variant="studio"
              size="icon"
              aria-label="Close"
              onClick={close}
              className="relative size-9"
            >
              <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 rotate-45 bg-foreground" />
              <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -rotate-45 bg-foreground" />
            </Button>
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
                className={`flex items-center justify-between border-b border-border/70 py-3 transition-all duration-500 ${mobile ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                style={{ transitionDelay: mobile ? `${80 + i * 45}ms` : "0ms" }}
              >
                <span className="min-w-0">
                  <span className="block font-['Funnel_Display'] text-[22px] font-medium leading-tight">
                    {n}
                  </span>
                  <span className="mt-0.5 block text-[12px] text-muted-foreground">{sub}</span>
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
              </a>
            ))}
            <Button
              variant="link"
              aria-expanded={open === "Industries"}
              onClick={() => setOpen(open === "Industries" ? null : "Industries")}
              className="flex h-auto w-full items-center justify-between border-b border-border/70 px-0 py-3 font-['Funnel_Display'] text-[22px] font-medium text-foreground hover:no-underline"
            >
              <span className="text-left">
                <span className="block leading-tight">Industries</span>
                <span className="mt-0.5 block font-sans text-[12px] font-normal text-muted-foreground">
                  Prop firms, brokers &amp; fintechs
                </span>
              </span>
              <ChevronDown
                className={`size-4 text-primary transition-transform ${open === "Industries" ? "rotate-180" : ""}`}
              />
            </Button>
            {mobile && open === "Industries" && <IndustryMenu onSelect={close} mobile />}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 text-[13px] text-muted-foreground">
            <a
              href={homeAnchor("#about")}
              onClick={close}
              className="rounded-lg border border-border/70 bg-background/40 px-3 py-2.5 text-center transition-colors hover:text-foreground"
            >
              About Imperio
            </a>
            <a
              href="/integrations"
              onClick={close}
              className="rounded-lg border border-border/70 bg-background/40 px-3 py-2.5 text-center transition-colors hover:text-foreground"
            >
              Impl. guides
            </a>
          </div>
          <Button asChild size="lg" className="mt-4 h-11 w-full justify-between px-4">
            <a href="/contact" onClick={close}>
              Get my free teardown
              <span className="button-arrow">
                <ArrowUpRight />
              </span>
            </a>
          </Button>
          <Button
            asChild
            variant="studio"
            size="lg"
            className="mt-2.5 h-11 w-full justify-between border-primary/35 bg-primary/10 px-4 text-foreground hover:border-primary/65"
          >
            <a
              href={clientLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Client Login, opens in a new tab"
              onClick={close}
            >
              <span className="flex items-center gap-2">
                <Lock className="size-3.5 text-primary" />
                Client Login
              </span>
              <ArrowUpRight className="size-4 text-primary" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
