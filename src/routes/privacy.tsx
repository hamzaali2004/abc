import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideShell } from "@/components/GuidePages";
import { guideOrigin } from "@/content/automation-guides";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Privacy Policy | Imperio Automation" },
      {
        name: "description",
        content:
          "How Imperio Automation collects, uses and protects project inquiry details, website analytics and client automation data.",
      },
      { property: "og:title", content: "Privacy Policy | Imperio Automation" },
      {
        property: "og:description",
        content: "Privacy practices and data handling for Imperio Automation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${guideOrigin}/privacy` },
    ],
    links: [{ rel: "canonical", href: `${guideOrigin}/privacy` }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <GuideShell>
      <main className="mx-auto max-w-3xl px-5 pt-14 pb-20 md:px-6 md:pt-24">
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          Imperio / Legal
        </span>
        <h1 className="mt-5 text-4xl font-medium leading-tight md:text-5xl">Privacy Policy</h1>
        <p className="mt-4 font-mono text-xs text-body-copy">Effective 2026 · Imperio Automation</p>

        <div className="guide-copy mt-10 space-y-8 border-t border-border pt-10">
          <section>
            <h2 className="text-xl font-medium text-foreground">1. Information we collect</h2>
            <p className="mt-3">
              When you submit a project brief on our <Link to="/contact">contact page</Link>, we
              collect only the contact details and operational context you voluntarily provide (your
              name, email, WhatsApp, or Telegram handle, optional company name, and project
              message).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-foreground">2. How we use inquiry data</h2>
            <p className="mt-3">
              Project inquiries are delivered via Web3Forms solely to respond to your request,
              prepare discovery scoping, and discuss potential engineering engagements. We do not
              sell, rent, or trade contact lists to third parties, and we never feed inquiry details
              or client operational data into public AI model training.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-foreground">3. Analytics &amp; server logs</h2>
            <p className="mt-3">
              Where enabled in production, basic Google Analytics page-view and lead-conversion
              counters measure site performance. Form message contents and personal inquiry text are
              never forwarded to analytics trackers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-foreground">4. Client system data</h2>
            <p className="mt-3">
              Production workflows, automations, and custom internal software built for clients run
              inside client-owned accounts and infrastructure. Credentials, API keys, and customer
              records remain under your administrative control and applicable vendor agreements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-foreground">5. Your rights &amp; contact</h2>
            <p className="mt-3">
              You may request access to, correction of, or deletion of any inquiry data you have
              shared with us at any time through our <Link to="/contact">project brief form</Link>.
            </p>
          </section>
        </div>
      </main>
    </GuideShell>
  );
}
