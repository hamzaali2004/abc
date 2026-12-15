import { createFileRoute } from "@tanstack/react-router";
import { guideClusters, guideOrigin } from "@/content/automation-guides";
import { guideSearchSummaries } from "@/content/guide-search";
import { engineeringGuides, interactiveTools } from "@/content/engineering-hub";

function buildLlmsTxt(): string {
  const lines: string[] = [
    "# Imperio Automation",
    "",
    "> Private AI Infrastructure Partner for high-volume prop trading firms, forex/crypto brokerages, and fintech startups across MT4/MT5, cTrader, TradeLocker, and custom dashboards.",
    "",
    `- Website: ${guideOrigin}/`,
    `- Engineering Hub: ${guideOrigin}/guides`,
    `- Project Brief: ${guideOrigin}/contact`,
    `- Implementation Guides Directory: ${guideOrigin}/integrations`,
    `- Sitemap: ${guideOrigin}/sitemap.xml`,
    "",
    "## Core Offerings & Engagement Model",
    "",
    "- **24/7 Trader Support**: Discord and Intercom support trained on your verified challenge rulebooks, built for NFP and CPI volume spikes.",
    "- **Automated Payout Pre-Audits**: Automatic checks for IP overlaps, copy-trading clusters, drawdown limits, and Sumsub KYC verification before money leaves.",
    "- **Checkout Recovery & IB Onboarding**: Abandoned challenge checkout recovery, blown-account reset flows, and affiliate/IB onboarding.",
    "- **Broker & Stack Sync**: Direct private integrations with MT4/MT5, cTrader, TradeLocker, custom prop dashboards, and internal CRMs.",
    "- **Engagements**: Scoped asynchronously from your project brief with a written architecture plan and fixed quote within 24 hours.",
    "",
    "## Interactive Browser Tools (Free, Zero Login)",
    "",
    ...interactiveTools.map(
      (tool) => `- [${tool.title}](${guideOrigin}${tool.slug}): ${tool.summary}`,
    ),
    "",
    "## Engineering Hub Blueprints (Prop Firms, Brokerages & Fintech Ops)",
    "",
    ...engineeringGuides.map(
      (guide) => `- [${guide.h1}](${guideOrigin}/guides/${guide.slug}): ${guide.aiSummary}`,
    ),
    "",
    "## Engineering Standards",
    "",
    "- 100% client ownership of source code, rules, and infrastructure",
    "- Private server isolation with zero public AI model training",
    "- Weekly live releases with human risk sign-off on high-value payouts",
    "",
    "## Industry Vertical Playbooks (21 Trading & Fintech Workflows)",
    "",
  ];

  for (const cluster of guideClusters) {
    lines.push(`### ${cluster.label}`, "");
    for (const guide of cluster.guides) {
      const summary = guideSearchSummaries[guide.number] ?? guide.description;
      lines.push(`- [${guide.h1}](${guideOrigin}${guide.slug}): ${summary}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

export const Route = createFileRoute("/llms.txt")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: () =>
        new Response(buildLlmsTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
          },
        }),
    },
  },
});
