import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GuideShell } from "@/components/GuidePages";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Calculator, Gauge, ShieldCheck } from "@/components/icons";
import { guideOrigin } from "@/content/automation-guides";
import { engineeringGuides, interactiveTools, type HubCategory } from "@/content/engineering-hub";

type FilterTab = "All" | "Interactive Tools" | HubCategory;

const tabs: FilterTab[] = ["All", "Interactive Tools", "Prop Firms", "Brokerages", "Fintech Ops"];

export const Route = createFileRoute("/guides/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Engineering Hub & Interactive Tools | Imperio Automation" },
      {
        name: "description",
        content:
          "Explore 10 deep trading stack blueprints, webhook payloads, a Prop Firm ROI Calculator, and a Payout Risk Simulator built for MT5, cTrader, and TradeLocker.",
      },
      { property: "og:title", content: "Engineering Hub & Interactive Tools | Imperio Automation" },
      {
        property: "og:description",
        content:
          "Technical blueprints, webhook schemas, and free interactive tools for high-volume prop firms, brokerages, and fintech desks.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${guideOrigin}/guides` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${guideOrigin}/guides` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Engineering Hub & Interactive Tools",
          url: `${guideOrigin}/guides`,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: engineeringGuides.length + interactiveTools.length,
            itemListElement: [
              ...interactiveTools.map((tool, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: tool.title,
                url: `${guideOrigin}${tool.slug}`,
              })),
              ...engineeringGuides.map((guide, index) => ({
                "@type": "ListItem",
                position: interactiveTools.length + index + 1,
                name: guide.h1,
                url: `${guideOrigin}/guides/${guide.slug}`,
              })),
            ],
          },
        }),
      },
    ],
  }),
  component: EngineeringHubPage,
});

function EngineeringHubPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredTools = useMemo(() => {
    if (activeTab !== "All" && activeTab !== "Interactive Tools") return [];
    if (!normalizedQuery) return interactiveTools;
    return interactiveTools.filter((tool) =>
      [tool.title, tool.summary, ...tool.tags].join(" ").toLowerCase().includes(normalizedQuery),
    );
  }, [activeTab, normalizedQuery]);

  const filteredGuides = useMemo(() => {
    if (activeTab === "Interactive Tools") return [];
    return engineeringGuides.filter((guide) => {
      if (activeTab !== "All" && guide.category !== activeTab) return false;
      if (!normalizedQuery) return true;
      return [guide.h1, guide.category, guide.eyebrow, guide.aiSummary, ...guide.platformTags]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [activeTab, normalizedQuery]);

  return (
    <GuideShell>
      <main className="mx-auto max-w-[1300px] px-5 pt-14 pb-20 md:px-6 md:pt-24">
        <div className="border-b border-border pb-12">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
            Imperio / Engineering Hub
          </span>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.08] md:text-6xl">
            Engineering Hub &amp; Interactive Tools
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-[1.65] text-muted-foreground">
            Technical blueprints, webhook payloads, and free browser calculators built for
            high-volume prop firms, forex/crypto brokerages, and fintech desks.
          </p>

          <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter Engineering Hub resources"
              className="flex flex-wrap gap-2"
            >
              {tabs.map((tab) => {
                const selected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab)}
                    className={`min-h-[40px] rounded-lg border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                      selected
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="w-full max-w-md">
              <label htmlFor="hub-search" className="sr-only">
                Search guides, platforms, or tools
              </label>
              <input
                id="hub-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search MT5, TradeLocker, cTrader, Sumsub, KYC..."
                className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
            </div>
          </div>
        </div>

        {filteredTools.length > 0 && (
          <section className="pt-14" aria-labelledby="tools-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  Zero-login calculators
                </p>
                <h2 id="tools-heading" className="mt-2 text-2xl font-medium md:text-3xl">
                  Interactive Simulators &amp; ROI Tools
                </h2>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {filteredTools.length} live browser tools
              </span>
            </div>

            <div className="mt-7 grid gap-5 lg:grid-cols-2">
              {filteredTools.map((tool, index) => {
                const Icon = index === 0 ? Calculator : Gauge;
                return (
                  <Link
                    key={tool.slug}
                    to={
                      tool.slug as
                        "/tools/prop-firm-roi-calculator" | "/tools/payout-risk-simulator"
                    }
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-border bg-card p-7 transition-colors hover:border-primary/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
                          {tool.eyebrow}
                        </span>
                        <Icon className="size-5 text-primary" />
                      </div>
                      <h3 className="mt-4 text-2xl font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                        {tool.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
                        {tool.summary}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                        {tool.tags.map((tag, tagIdx) => (
                          <span key={tag} className="inline-flex items-center gap-2">
                            {tagIdx > 0 && (
                              <span aria-hidden="true" className="text-border">
                                /
                              </span>
                            )}
                            <span>{tag}</span>
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                        {tool.ctaLabel}
                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {filteredGuides.length > 0 && (
          <section className="pt-16" aria-labelledby="matrix-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  Integration matrix
                </p>
                <h2 id="matrix-heading" className="mt-2 text-2xl font-medium md:text-3xl">
                  Deep Technical Blueprints
                </h2>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {filteredGuides.length} blueprints shown
              </span>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {filteredGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  to="/guides/$slug"
                  params={{ slug: guide.slug }}
                  className="group flex flex-col justify-between rounded-[18px] border border-border bg-card p-6 transition-colors hover:border-primary/45"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
                        {String(guide.number).padStart(2, "0")} / {guide.eyebrow}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                        {guide.category}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                      {guide.h1}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">
                      {guide.metaDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-muted-foreground">
                      {guide.platformTags.map((tag, tagIdx) => (
                        <span key={tag} className="inline-flex items-center gap-2">
                          {tagIdx > 0 && (
                            <span aria-hidden="true" className="text-border">
                              ·
                            </span>
                          )}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-primary">
                      Read blueprint
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {filteredTools.length === 0 && filteredGuides.length === 0 && (
          <div className="mt-14 rounded-[18px] border border-border bg-card p-10 text-center">
            <p className="text-lg font-medium text-foreground">
              No matching guides or tools found.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try clearing your search or switching back to the All view.
            </p>
            <Button
              type="button"
              variant="studio"
              className="mt-6"
              onClick={() => {
                setActiveTab("All");
                setQuery("");
              }}
            >
              Reset filters
            </Button>
          </div>
        )}

        <section className="mt-20 rounded-[22px] border border-border bg-card p-8 md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_auto]">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
                <ShieldCheck className="size-4" />
                Private VPC deployment
              </span>
              <h2 className="mt-3 text-3xl font-medium leading-tight md:text-4xl">
                Need one of these built inside your stack?
              </h2>
              <p className="mt-3 max-w-xl text-[16px] leading-[1.6] text-muted-foreground">
                No sales calls required. Share your platform stack and main bottleneck, and get a
                written architecture plan and fixed quote within 24 hours.
              </p>
            </div>
            <Button asChild size="lg" className="hero-button">
              <Link to="/contact">
                Start project brief
                <span className="button-arrow">
                  <ArrowUpRight />
                </span>
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </GuideShell>
  );
}
