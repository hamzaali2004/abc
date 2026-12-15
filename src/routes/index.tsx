import type React from "react";
import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useExperience } from "@/hooks/use-experience";
import { ServicesAccordion, CaseStudies, ProcessBand } from "@/components/StudioSections";
import { FaqSection, Booking, MegaFooter, homeFaqs } from "@/components/ClosingSections";
import { SiteNav } from "@/components/SiteNav";
import { SwissHalftone } from "@/components/swiss/SwissHalftone";
import { ArrowUpRight, ArrowRight, RotateCcw } from "@/components/icons";
import { PremiumSections } from "@/components/PremiumSections";
import { ExperienceSections, GiantWordmark } from "@/components/ExperienceSections";
import { founderTestimonials } from "@/components/FounderVideos";
import { ClientClipsCarousel } from "@/components/ClientClipsCarousel";
import { VslShowcase } from "@/components/VslShowcase";
import { SwissEngine } from "@/components/swiss/SwissEngine";
import { TextTestimonials } from "@/components/swiss/TextTestimonials";
import { SectionSpy } from "@/components/swiss/SectionSpy";
import { IntegrationToolIcon } from "@/components/IntegrationToolIcon";
import { FloatingBrief } from "@/components/swiss/FloatingBrief";
import { useSwissParallax } from "@/components/swiss/useSwissParallax";
import { guideOrigin } from "@/content/automation-guides";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      {
        title: "Imperio Automation | Private AI Infrastructure for High-Volume Trading Firms",
      },
      {
        name: "description",
        content:
          "Private AI infrastructure for prop trading firms, brokerages, and fintechs. 24/7 Discord support, automated payout pre-audits, and MT4/MT5/TradeLocker systems.",
      },
      {
        property: "og:title",
        content: "Imperio Automation | Private AI Infrastructure for High-Volume Trading Firms",
      },
      {
        property: "og:description",
        content:
          "Private AI support agents, payout pre-audits, checkout recovery, and isolated integrations across MT4/MT5, cTrader, and TradeLocker.",
      },
      {
        name: "twitter:title",
        content: "Imperio Automation | Private AI Infrastructure for High-Volume Trading Firms",
      },
      {
        name: "twitter:description",
        content:
          "Private AI Infrastructure Partner for prop trading firms, forex/crypto brokerages, and fintech teams.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://imperioautomation.com/" },
    ],
    links: [{ rel: "canonical", href: `${guideOrigin}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${guideOrigin}/#organization`,
              name: "Imperio Automation",
              url: `${guideOrigin}/`,
              logo: `${guideOrigin}/imperio-mark.svg`,
              image: `${guideOrigin}/og-image.png`,
              description:
                "Private AI infrastructure, automated payout pre-audits, 24/7 trader support agents, and isolated broker integrations for prop trading firms, brokerages, and fintechs.",
              knowsAbout: [
                "Private AI Infrastructure for Trading Firms",
                "MT4 and MT5 Integrations",
                "cTrader and TradeLocker",
                "Automated Payout Pre-Audits",
                "24/7 Discord Trader Support",
                "Affiliate and IB Onboarding",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                url: `${guideOrigin}/contact`,
              },
            },
            {
              "@type": "WebSite",
              "@id": `${guideOrigin}/#website`,
              url: `${guideOrigin}/`,
              name: "Imperio Automation",
              inLanguage: "en",
              publisher: { "@id": `${guideOrigin}/#organization` },
            },
            {
              "@type": "ProfessionalService",
              "@id": `${guideOrigin}/#service`,
              name: "Imperio Automation",
              url: `${guideOrigin}/`,
              image: `${guideOrigin}/og-image.png`,
              priceRange: "$$$",
              areaServed: "Worldwide",
              serviceType: [
                "24/7 Rulebook-Trained Trader Support",
                "Automated Payout & Copy-Trade Pre-Audits",
                "Abandoned Checkout & Account Recovery",
                "Private Broker & Prop Dashboard Integrations",
              ],
              provider: { "@id": `${guideOrigin}/#organization` },
            },
            {
              "@type": "FAQPage",
              "@id": `${guideOrigin}/#faq`,
              mainEntity: homeFaqs.map(([question, answer]) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: answer,
                },
              })),
            },
            {
              "@type": "VideoObject",
              name: "Imperio Automation | 42-Second Private Infrastructure Briefing",
              description:
                "Overview of Imperio Core connecting MT5, TradeLocker, and Discord into private client-owned cloud servers with under 2 second payout risk gates.",
              thumbnailUrl: `${guideOrigin}/og-image.png`,
              embedUrl: `${guideOrigin}/#film`,
            },
            ...founderTestimonials.map((item) => ({
              "@type": "VideoObject",
              name: `${item.name} (${item.title}) | Client Testimonial`,
              description: item.quote,
              contentUrl: `${guideOrigin}${item.src}`,
              thumbnailUrl: item.poster.startsWith("/")
                ? `${guideOrigin}${item.poster}`
                : `${guideOrigin}/og-image.png`,
              embedUrl: `${guideOrigin}/#founders`,
            })),
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const guarantees = [
  ["100%", "You own all code & IP"],
  ["Private", "Client-owned infrastructure"],
  ["Gated", "Deterministic payout rules"],
] as const;

const tickerIcon: Record<string, number> = {
  "MT4 / MT5": 5,
  cTrader: 6,
  TradeLocker: 7,
  Discord: 1,
  Intercom: 2,
  Sumsub: 8,
  Stripe: 3,
  Slack: 0,
  Postgres: 11,
  HubSpot: 4,
};

const technologies = [
  "MT4 / MT5",
  "cTrader",
  "TradeLocker",
  "Discord",
  "Intercom",
  "Sumsub",
  "Stripe",
  "Slack",
  "Postgres",
  "HubSpot",
];

function HeroGauge() {
  const [surging, setSurging] = useState(false);
  const timerRef = useRef<number | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerSurge = () => {
    setSurging(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setSurging(false), 1850);
    const gaugeEl = heroRef.current;
    const section = gaugeEl?.closest("section");
    if (section && gaugeEl) {
      const sr = section.getBoundingClientRect();
      const gr = gaugeEl.getBoundingClientRect();
      window.dispatchEvent(
        new CustomEvent("imperio:hero-wave", {
          detail: {
            x: gr.left - sr.left + gr.width * 0.5,
            y: gr.top - sr.top + gr.height * 0.5,
          },
        }),
      );
    } else {
      window.dispatchEvent(new CustomEvent("imperio:hero-wave"));
    }
  };

  return (
    <div ref={heroRef} className="sw-gauge" data-surge={surging || undefined}>
      <p className="sw-glabel">
        <span>{surging ? "NFP surge wave active" : guarantees[0][1]}</span>
        <span className="sw-gdot" aria-hidden />
      </p>
      <p className="sw-gval" aria-live="polite">
        {surging ? (
          <>
            4.2<small>x load</small>
          </>
        ) : (
          <>
            {guarantees[0][0].replace("%", "")}
            <small>%</small>
          </>
        )}
      </p>
      <div className="sw-gbar" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
      <dl className="sw-grows">
        {guarantees.slice(1).map(([val, label]) => (
          <div key={label}>
            <dt>{val}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
      <button type="button" onClick={triggerSurge} className="sw-throw">
        <span>Test spike wave</span>
        <RotateCcw className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

function Index() {
  useExperience();
  useSwissParallax();
  const headline = ["Private AI", "Infrastructure", "for Trading Firms."] as const;

  return (
    <div id="top" className="mobile-refined min-h-screen overflow-x-clip">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />

      <section
        id="main"
        className="marble-hero sw-hero relative isolate touch-pan-y"
        aria-labelledby="hero-title"
      >
        <SwissHalftone
          kind="plume"
          quiet=".sw-h1 > span, .sw-lead p, .sw-gauge, .sw-kicker"
          calm=".sw-lead a, .sw-ctas a"
          phoneScope="section"
        />
        <div className="hm-grid" aria-hidden="true">
          <i className="hm-rule hm-rule-top" />
          <span className="hm-col" />
          <span className="hm-col" />
          <span className="hm-col" />
          <span className="hm-col" />
          <i className="hm-rule hm-rule-bottom" />
          <i className="hm-rule hm-rule-mid" />
          <b className="hm-x" style={{ left: "25%", top: "0" }} />
          <b className="hm-x" style={{ left: "50%", top: "0" }} />
          <b className="hm-x" style={{ left: "75%", top: "0" }} />
          <b className="hm-x" style={{ left: "25%", top: "62%" }} />
          <b className="hm-x" style={{ left: "50%", top: "62%" }} />
          <b className="hm-x" style={{ left: "75%", top: "62%" }} />
          <b className="hm-x" style={{ left: "25%", top: "100%" }} />
          <b className="hm-x" style={{ left: "50%", top: "100%" }} />
          <b className="hm-x" style={{ left: "75%", top: "100%" }} />
        </div>
        <div className="sw-hero-grid">
          <div className="hero-kicker sw-kicker">
            <span className="sw-sq" aria-hidden />
            For prop firms, brokerages &amp; fintechs
          </div>

          <HeroGauge />

          <h1 id="hero-title" className="sw-h1">
            {headline.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>

          <div className="sw-lead">
            <p>
              We build custom AI support agents, payout audits, and internal tools inside your own
              servers. Cut ticket backlogs, catch risky payouts early, and keep every byte of trader
              data private.
            </p>
            <div className="sw-ctas">
              <a className="sw-btn sw-solid sw-btn-lg" href="/contact">
                Get my free teardown <ArrowUpRight className="sw-arr size-4" />
              </a>
              <a
                className="sw-btn sw-line sw-btn-lg"
                href="#film"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("film")?.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                      ? "auto"
                      : "smooth",
                    block: "center",
                  });
                }}
              >
                Watch the 42-sec demo <ArrowRight className="sw-arr size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="brand-marquee relative overflow-hidden py-6 md:py-9"
        aria-label="Technology ecosystem"
      >
        {[technologies, technologies.slice().reverse()].map((row, r) => (
          <div
            key={r}
            className={`brand-track flex w-max font-display text-2xl font-medium ${r ? "mt-5 brand-track-reverse" : ""}`}
          >
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="brand-group flex shrink-0 items-center"
              >
                {row.map((technology) => (
                  <span key={technology} className="sw-tick">
                    <IntegrationToolIcon index={tickerIcon[technology] ?? 5} />
                    {technology}
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </section>

      <section className="sw-plate-sec light" aria-label="Private infrastructure stack">
        <div className="sw-plate-grid">
          <div className="sw-plate">
            <SwissEngine />
          </div>
        </div>
      </section>

      <VslShowcase />

      <div className="light bg-background text-foreground">
        <ServicesAccordion />
        <div className="ink bg-background text-foreground">
          <ClientClipsCarousel />
        </div>
        <CaseStudies />
        <ProcessBand />
        <ExperienceSections />
        <TextTestimonials />
        <PremiumSections />
        <FaqSection />
      </div>
      <Booking />
      <div className="swiss-band ink" aria-hidden="true">
        <SwissHalftone kind="cool" />
      </div>
      <GiantWordmark />
      <MegaFooter />
      <FloatingBrief />
      <SectionSpy />
    </div>
  );
}
