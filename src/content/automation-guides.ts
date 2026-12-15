import drafts from "./automation-guides.json";
import { guideSearchSummaries } from "./guide-search";

export const guides = drafts;
export type AutomationGuide = (typeof guides)[number];
export const findGuide = (slug: string) => guides.find((guide) => guide.key === slug);
export const guideOrigin = "https://imperioautomation.com";

// A single primary cluster keeps the 5-column Industries menu complete and nonduplicated.
export const guideClusters = [
  {
    id: "prop-trading-firms",
    label: "Prop Trading Firms",
    numbers: [1, 2, 3, 4, 5],
  },
  {
    id: "forex-crypto-brokerages",
    label: "Forex & Crypto Brokerages",
    numbers: [6, 7, 8, 9],
  },
  {
    id: "fintech-payments",
    label: "Fintech & Payments",
    numbers: [10, 11, 12, 13],
  },
  {
    id: "trading-operations",
    label: "Trading Operations",
    numbers: [14, 15, 16, 17],
  },
  {
    id: "platform-ecosystems",
    label: "Platform Ecosystems",
    numbers: [18, 19, 20, 21],
  },
].map((cluster) => ({
  ...cluster,
  guides: guides.filter((guide) => cluster.numbers.includes(guide.number)),
}));

function parseGuideFaqs(guide: AutomationGuide): Array<{ question: string; answer: string }> {
  const faqSection = guide.sections.find((section) =>
    /frequently asked questions/i.test(section.heading),
  );
  if (!faqSection) return [];
  const matches = [...faqSection.body.matchAll(/\*\*([^*]+)\*\*\s*\n+([\s\S]*?)(?=\n+\*\*|$)/g)];
  return matches
    .map((match) => ({
      question: (match[1] ?? "").trim(),
      answer: (match[2] ?? "").replace(/\s+/g, " ").trim(),
    }))
    .filter((item) => item.question.length > 0 && item.answer.length > 0);
}

export function guideHead(guide: AutomationGuide) {
  const specificSummary = guideSearchSummaries[guide.number];
  const candidate = specificSummary ? `${guide.industry}: ${specificSummary}` : guide.description;
  const description = candidate.length <= 160 ? candidate : guide.description;
  const url = guideOrigin + guide.slug;
  const summary = guide.sections.find((section) => section.heading === "Direct answer")?.body;
  const faqs = parseGuideFaqs(guide);
  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "TechArticle",
      "@id": url + "#article",
      headline: guide.h1,
      description,
      abstract: summary,
      image: `${guideOrigin}/og-image.png`,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      inLanguage: "en",
      articleSection: guideClusters.find((cluster) => cluster.numbers.includes(guide.number))
        ?.label,
      about: { "@type": "Thing", name: guide.industry },
      author: {
        "@type": "Organization",
        "@id": guideOrigin + "/#organization",
        name: "Imperio Automation",
        url: guideOrigin,
      },
      publisher: {
        "@type": "Organization",
        "@id": guideOrigin + "/#organization",
        name: "Imperio Automation",
        url: guideOrigin,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Imperio Automation",
          item: guideOrigin + "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Implementation guides",
          item: guideOrigin + "/integrations",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: guide.industry,
          item: guideOrigin + guide.slug,
        },
      ],
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": url + "#faq",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    meta: [
      { title: guide.title },
      { name: "description", content: description },
      { property: "og:title", content: guide.title },
      { property: "og:description", content: description },
      { name: "twitter:title", content: guide.title },
      { name: "twitter:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: guideOrigin + guide.slug },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: guideOrigin + guide.slug }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }),
      },
    ],
  };
}
