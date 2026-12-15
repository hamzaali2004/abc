import { Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { SiteNav } from "@/components/SiteNav";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { guideClusters, type AutomationGuide } from "@/content/automation-guides";
import "@/styles/guides.css";

export function GuideShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="guide-page min-h-screen bg-background text-foreground">
      <SiteNav />
      {children}
      <footer className="mx-auto mt-20 flex max-w-[1300px] flex-wrap justify-between gap-5 border-t border-border px-5 py-8 text-sm md:px-6">
        <Link to="/integrations" className="text-body-copy hover:text-foreground">
          All implementation guides
        </Link>
        <span className="text-body-copy">© 2026 Imperio Automation</span>
      </footer>
    </div>
  );
}

export function GuideDirectory() {
  return (
    <GuideShell>
      <main className="mx-auto max-w-[1300px] px-5 pt-14 md:px-6 md:pt-24">
        <div className="border-b border-border pb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            Imperio / Implementation library
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
            Trading &amp; fintech playbooks
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed">
            Private infrastructure workflows for prop trading firms, forex and crypto brokerages,
            fintech payments, trading ops desks, and multi-platform bridges.
          </p>
        </div>
        <nav
          aria-label="Workflow categories"
          className="flex flex-wrap gap-x-6 gap-y-4 border-b border-border py-6 text-sm"
        >
          {guideClusters.map((cluster) => (
            <a
              key={cluster.id}
              href={`#${cluster.id}`}
              className="text-body-copy transition-colors hover:text-primary"
            >
              {cluster.label}{" "}
              <span className="ml-1 font-mono text-xs text-primary">{cluster.guides.length}</span>
            </a>
          ))}
        </nav>
        {guideClusters.map((cluster, index) => (
          <section key={cluster.id} id={cluster.id} className="scroll-mt-24 pt-12 md:pt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-5">
              <h2 className="text-2xl font-medium md:text-3xl">
                <span className="mr-4 font-mono text-xs text-primary">0{index + 1}</span>
                {cluster.label}
              </h2>
              <span className="font-mono text-xs text-body-copy">
                {cluster.guides.length} workflows
              </span>
            </div>
            <div className="grid gap-x-10 md:grid-cols-2">
              {cluster.guides.map((guide) => (
                <Link
                  key={guide.key}
                  to="/integrations/$slug"
                  params={{ slug: guide.key }}
                  className="group flex min-w-0 items-start justify-between gap-5 border-b border-border py-7"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-primary">
                      {String(guide.number).padStart(2, "0")} / {guide.tools.split(";")[0]}
                    </span>
                    <h3 className="mt-3 text-xl font-medium leading-snug transition-colors group-hover:text-primary">
                      {guide.industry}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed">{guide.h1}</p>
                  </div>
                  <ArrowUpRight className="mt-2 size-5 shrink-0 text-body-copy transition-colors group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
    </GuideShell>
  );
}

const sectionId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function GuideArticle({ guide }: { guide: AutomationGuide }) {
  const summary = guide.sections.find((section) => section.heading === "Direct answer");
  const sections = guide.sections.filter(
    (section) => !["Direct answer", "Related implementation guides"].includes(section.heading),
  );
  return (
    <GuideShell>
      <main className="mx-auto max-w-[1300px] px-5 pt-12 md:px-6 md:pt-20">
        <div className="max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-xs text-body-copy">
            <Link to="/">Imperio Automation</Link>
            <span>/</span>
            <Link to="/integrations">Implementation guides</Link>
            <span>/</span>
            <span aria-current="page">{guide.industry}</span>
          </nav>
          <div className="mt-8 font-mono text-xs uppercase tracking-widest text-primary">
            {guide.tools.split(";")[0]} / Implementation guide
          </div>
          <h1 className="mt-5 text-4xl font-medium leading-[1.14] md:text-5xl">{guide.h1}</h1>
          <div className="guide-copy mt-7 max-w-3xl">
            {summary && <ReactMarkdown>{summary.body}</ReactMarkdown>}
          </div>
          <div className="mt-8 border-t border-border py-5 font-mono text-xs leading-6 text-body-copy">
            Tools: {guide.tools}
          </div>
        </div>
        <div className="mt-8 grid min-w-0 gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav
              aria-label="On this page"
              className="sticky top-28 space-y-4 border-l border-border pl-5 text-xs leading-5 text-body-copy"
            >
              {sections.map((section) => (
                <a
                  key={section.heading}
                  href={`#${sectionId(section.heading)}`}
                  className="block hover:text-primary"
                >
                  {section.heading}
                </a>
              ))}
              <a href="#related-guides" className="block hover:text-primary">
                Related guides
              </a>
            </nav>
          </aside>
          <article className="min-w-0 max-w-3xl">
            {sections.map((section, index) => (
              <section
                key={section.heading}
                id={sectionId(section.heading)}
                className="scroll-mt-28 border-t border-border py-9 md:py-12"
              >
                <div className="mb-5 flex items-start gap-4">
                  <span className="mt-1.5 font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-2xl font-medium leading-snug md:text-3xl">
                    {section.heading}
                  </h2>
                </div>
                {section.heading === "Outcome to measure" && (
                  <span className="mb-5 block font-mono text-xs leading-5 text-primary">
                    Illustrative planning metrics only. Not verified client results.
                  </span>
                )}
                <div className="guide-copy">
                  <ReactMarkdown>{section.body}</ReactMarkdown>
                </div>
                {section.heading === "Work with Imperio Automation" && (
                  <Button asChild size="lg" className="mt-7">
                    <Link to="/contact">
                      Scope this workflow
                      <span className="button-arrow">
                        <ArrowUpRight />
                      </span>
                    </Link>
                  </Button>
                )}
              </section>
            ))}
            <section id="related-guides" className="scroll-mt-28 border-t border-border pt-10">
              <h2 className="text-2xl font-medium">Related implementation guides</h2>
              <div className="mt-6 divide-y divide-border">
                {guide.related.map((related) => (
                  <Link
                    key={related.slug}
                    to="/integrations/$slug"
                    params={{ slug: related.slug }}
                    className="group flex items-center justify-between gap-4 py-5 text-sm leading-relaxed"
                  >
                    <span className="group-hover:text-primary">{related.label}</span>
                    <ArrowRight className="size-4 shrink-0 text-primary" />
                  </Link>
                ))}
              </div>
            </section>
          </article>
        </div>
      </main>
    </GuideShell>
  );
}
