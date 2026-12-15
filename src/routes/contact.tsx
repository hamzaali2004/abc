import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { GuideShell } from "@/components/GuidePages";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check } from "@/components/icons";
import { ContactSteps } from "@/components/swiss/ContactSteps";
import { SwissHalftone } from "@/components/swiss/SwissHalftone";
import { contactSchema, contactEndpoint, contactFormId, isEmailAddress } from "@/lib/contact";
import { trackInquiry } from "@/lib/analytics";
import { guideOrigin } from "@/content/automation-guides";
import "@/styles/contact.css";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  validateSearch: (
    search: Record<string, unknown>,
  ): {
    question?: string;
    scope?: string;
  } => ({
    ...(typeof search["question"] === "string" && search["question"].trim()
      ? { question: search["question"].trim().slice(0, 1000) }
      : {}),
    ...(typeof search["scope"] === "string" && search["scope"].trim()
      ? { scope: search["scope"].trim().slice(0, 64) }
      : {}),
  }),
  head: () => ({
    meta: [
      { title: "Start Project Brief | Imperio Automation" },
      {
        name: "description",
        content:
          "Share your trading stack and operational bottleneck. Discuss discovery, project scope and fixed pricing with Imperio Automation.",
      },
      { property: "og:title", content: "Start Project Brief | Imperio Automation" },
      {
        property: "og:description",
        content:
          "Share your MT4/MT5, cTrader, or TradeLocker setup. We review your brief and agree scope and pricing before work begins.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: guideOrigin + "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: guideOrigin + "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${guideOrigin}/contact#page`,
          url: `${guideOrigin}/contact`,
          name: "Start Project Brief | Imperio Automation",
          description: "Submit your trading stack and automation bottleneck to Imperio Automation.",
          inLanguage: "en",
          mainEntity: {
            "@type": "Organization",
            "@id": `${guideOrigin}/#organization`,
            name: "Imperio Automation",
            url: `${guideOrigin}/`,
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

const scopePresets: Record<string, { label: string; draft: string }> = {
  "rulebook-support": {
    label: "Rulebook Support Pilot ($3,000+)",
    draft:
      "Interested in the Rulebook-Trained Discord/Intercom Support pilot ($3,000+). Stack & monthly ticket volume: ",
  },
  "checkout-recovery": {
    label: "Checkout Recovery Pilot ($3,000+)",
    draft:
      "Interested in the Checkout Recovery pilot ($3,000+) for abandoned checkouts & blown challenge resets. Current CRM/checkout setup: ",
  },
  "payout-audit": {
    label: "Payout Pre-Audits Build",
    draft:
      "Interested in deterministic Payout Pre-Audits & Risk Lead review gates. Trading platforms & monthly payout volume: ",
  },
  "ib-ops": {
    label: "IB & Affiliate Ops Build",
    draft:
      "Interested in automated IB & Affiliate onboarding, KYC verification, and payout tier syncing. Current partner stack: ",
  },
  "broker-sync": {
    label: "Broker & Stack Sync Build",
    draft:
      "Interested in Broker & Stack Sync across MT4/MT5, cTrader, TradeLocker, Stripe, and our dashboard. Current stack: ",
  },
  "care-monitoring": {
    label: "Care & Monitoring Retainer",
    draft:
      "Interested in ongoing Care & Monitoring coverage for high-volatility events and pipeline updates. Current systems: ",
  },
  teardown: {
    label: "Free Automation Teardown",
    draft:
      "Requesting a free Automation Teardown & written bottleneck blueprint. Main operational bottleneck: ",
  },
  "core-build": {
    label: "Core System Build",
    draft:
      "Requesting a fixed quote for a Core System Build inside our servers. Trading stack & priority workflows: ",
  },
  retainer: {
    label: "Infrastructure Partner Retainer",
    draft:
      "Interested in an Infrastructure Partner retainer for priority engineering & monitoring. Current setup: ",
  },
};

function ContactPage() {
  const { question, scope } = Route.useSearch();
  const activeScope = scope ? scopePresets[scope] : undefined;
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [message, setMessage] = useState(() => question ?? activeScope?.draft ?? "");
  useEffect(() => {
    if (question) setMessage(question);
    else if (activeScope) setMessage((prev) => (prev.trim() ? prev : activeScope.draft));
  }, [question, activeScope]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    const parsed = contactSchema.safeParse(Object.fromEntries(data));
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    const contactChannel = parsed.data.email;
    const payload: Record<string, string> = {
      access_key: contactFormId,
      name: parsed.data.name,
      contact_channel: contactChannel,
      message: parsed.data.message,
      subject: "Imperio Automation: project brief",
      from_name: "Imperio Automation website",
      botcheck: "",
    };
    if (parsed.data.company) payload["company"] = parsed.data.company;
    if (isEmailAddress(contactChannel)) payload["email"] = contactChannel;

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("submission_failed");
      setStatus("success");
      setMessage("");
      form.reset();
      trackInquiry();
    } catch {
      setError(
        "Your message could not be sent right now. Please check your details and try again.",
      );
      setStatus("error");
    }
  }

  return (
    <GuideShell>
      <main className="contact-hero relative isolate touch-pan-y">
        <SwissHalftone quiet=".contact-intro h1, .contact-lede, .sw-csteps, .contact-brief, .contact-register, .hero-kicker" />
        <div className="contact-shell relative mx-auto max-w-[1300px] px-5 pb-20 pt-12 md:px-6 md:pb-28 md:pt-20">
          <div className="contact-register">
            <span>Imperio / Prop &amp; Broker Ops</span>
            <span>Financial Infrastructure</span>
          </div>
          <div className="contact-layout">
            <section className="contact-intro min-w-0" aria-labelledby="contact-title">
              <div className="hero-kicker">
                <span className="hero-registration" aria-hidden />
                Prop &amp; brokerage engineering
              </div>
              <h1 id="contact-title">Let&apos;s build your private stack.</h1>
              <p className="contact-lede">
                Drop a message with your stack and bottleneck. Your Automation Teardown and
                30-minute discovery call are free. Builds start at $3,000+ with a fixed quote in
                writing before work begins.
              </p>
            </section>

            <section className="contact-brief min-w-0" aria-labelledby="brief-title">
              <div className="contact-brief-head">
                <div>
                  <span className="contact-panel-kicker">
                    {activeScope ? `Project intake · ${activeScope.label}` : "Project intake / 01"}
                  </span>
                  <h2 id="brief-title">Your project brief</h2>
                </div>
                <span className="contact-live">
                  <span aria-hidden />
                  Open channel
                </span>
              </div>
              {status === "success" ? (
                <div role="status" className="contact-success">
                  <span className="contact-success-icon">
                    <Check />
                  </span>
                  <span className="contact-panel-kicker">Brief received</span>
                  <h2>Message sent.</h2>
                  <p>
                    Your brief has been accepted. We will review your stack and reply through the
                    contact channel you provided to agree next steps.
                  </p>
                  <Button variant="studio" size="lg" onClick={() => setStatus("idle")}>
                    Send another brief
                  </Button>
                </div>
              ) : (
                <form
                  action={contactEndpoint}
                  method="POST"
                  onSubmit={submit}
                  className="contact-form"
                >
                  <input type="hidden" name="access_key" value={contactFormId} />
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                  <div className="contact-field-row">
                    <label className="contact-field" htmlFor="name">
                      <span>01 / Your name</span>
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={100}
                        placeholder="Your name"
                      />
                    </label>
                    <label className="contact-field" htmlFor="email">
                      <span>02 / Your email, WhatsApp, or Telegram</span>
                      <input
                        id="email"
                        name="email"
                        type="text"
                        autoComplete="email"
                        required
                        maxLength={254}
                        placeholder="you@company.com, +1..., or @handle"
                      />
                    </label>
                  </div>
                  <label className="contact-field" htmlFor="company">
                    <span>
                      03 / Company <em>Optional</em>
                    </span>
                    <input
                      id="company"
                      name="company"
                      autoComplete="organization"
                      maxLength={150}
                      placeholder="Firm or brokerage name"
                    />
                  </label>
                  <label className="contact-field" htmlFor="message">
                    <span>04 / The operational bottleneck</span>
                    <textarea
                      id="message"
                      name="message"
                      required
                      maxLength={5000}
                      rows={6}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="e.g., Payout pre-audits, 24/7 Discord triage during NFP, abandoned checkouts, or IB onboarding…"
                    />
                  </label>
                  {error && (
                    <p role="alert" className="contact-error">
                      {error}
                    </p>
                  )}
                  <div className="contact-form-actions">
                    <span>
                      Scope agreed in writing
                      <br />
                      Before work begins
                    </span>
                    <Button type="submit" size="lg" disabled={status === "sending"}>
                      {status === "sending" ? "Sending…" : "Send my brief"}
                      <span className="button-arrow">
                        <ArrowUpRight />
                      </span>
                    </Button>
                  </div>
                </form>
              )}
              <div className="contact-brief-foot">
                <span>Not sure what to automate yet?</span>
                <Link to="/integrations">
                  Explore industry workflows <ArrowUpRight />
                </Link>
              </div>
            </section>
            <ContactSteps />
          </div>
        </div>
      </main>
    </GuideShell>
  );
}
