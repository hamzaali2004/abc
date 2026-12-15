import { createFileRoute } from "@tanstack/react-router";
import { GuideDirectory } from "@/components/GuidePages";
import { guideOrigin, guides } from "@/content/automation-guides";

export const Route = createFileRoute("/integrations/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Trading & Fintech Industry Playbooks | Imperio Automation" },
      {
        name: "description",
        content:
          "21 practical automation playbooks for prop trading firms, forex/crypto brokerages, payment gateways, trading ops, and MT4/MT5/TradeLocker ecosystems.",
      },
      {
        property: "og:title",
        content: "Trading & Fintech Industry Playbooks | Imperio Automation",
      },
      {
        property: "og:description",
        content:
          "Explore 21 vertical playbooks for prop firms, brokerages, fintech payment desks, and multi-platform trading operations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: guideOrigin + "/integrations" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: guideOrigin + "/integrations" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Industry Automation Guides",
          url: guideOrigin + "/integrations",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: guides.length,
            itemListElement: guides.map((guide, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: guide.h1,
              url: guideOrigin + guide.slug,
            })),
          },
        }),
      },
    ],
  }),
  component: GuideDirectory,
});
