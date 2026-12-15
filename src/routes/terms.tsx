import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideShell } from "@/components/GuidePages";
import { guideOrigin } from "@/content/automation-guides";

export const Route = createFileRoute("/terms")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Terms of Service | Imperio Automation" },
      {
        name: "description",
        content:
          "Terms governing use of the Imperio Automation website, implementation guides and client software engineering engagements.",
      },
      { property: "og:title", content: "Terms of Service | Imperio Automation" },
      {
        property: "og:description",
        content: "Terms and conditions for Imperio Automation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${guideOrigin}/terms` },
    ],
    links: [{ rel: "canonical", href: `${guideOrigin}/terms` }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <GuideShell>
      <main className="mx-auto max-w-3xl px-5 pt-14 pb-20 md:px-6 md:pt-24">
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          Imperio / Legal
        </span>
        <h1 className="mt-5 text-4xl font-medium leading-tight md:text-5xl">Terms of Service</h1>
        <p className="mt-4 font-mono text-xs text-body-copy">Effective 2026 · Imperio Automation</p>

        <div className="guide-copy mt-10 space-y-8 border-t border-border pt-10">
          <section>
            <h2 className="text-xl font-medium text-foreground">1. Website &amp; guides</h2>
            <p className="mt-3">
              The architecture notes, ROI calculator estimates, and{" "}
              <Link to="/integrations">industry implementation guides</Link> published on this site
              are provided for general informational and planning purposes. Exact workflow
              architecture, third-party API limits, and compliance requirements depend on each
              client&apos;s systems and contracts.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-foreground">2. Engagements &amp; scope</h2>
            <p className="mt-3">
              All paid audits, custom builds, and monitoring retainers are governed by a separate
              written statement of work agreed prior to commencement, specifying deliverables,
              pricing, acceptance criteria, and support terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-foreground">3. Intellectual property</h2>
            <p className="mt-3">
              Upon full payment under a client engagement, custom workflow definitions, source code,
              prompts, and documentation created specifically for your project are owned by you and
              delivered into your designated accounts. Site design, branding, and published
              reference materials remain the property of Imperio Automation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-foreground">4. Limitation of liability</h2>
            <p className="mt-3">
              To the extent permitted by law, this website and its illustrative guides are provided
              &ldquo;as is&rdquo; without warranties of uninterrupted availability or specific
              financial return. For production SLAs, refer to your signed client agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-foreground">5. Contact</h2>
            <p className="mt-3">
              Questions regarding these terms can be submitted anytime via our{" "}
              <Link to="/contact">project brief form</Link>.
            </p>
          </section>
        </div>
      </main>
    </GuideShell>
  );
}
