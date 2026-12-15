import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { GuideArticle, GuideShell } from "@/components/GuidePages";
import { findGuide, guideHead } from "@/content/automation-guides";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/integrations/$slug")({
  staticData: { sitemap: true },
  beforeLoad: ({ params }) => {
    const guide = findGuide(params.slug);
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ params }) => {
    const guide = findGuide(params.slug);
    return guide
      ? guideHead(guide)
      : {
          meta: [
            { title: "Guide not found | Imperio Automation" },
            { name: "robots", content: "noindex" },
          ],
        };
  },
  component: GuidePage,
  notFoundComponent: () => (
    <GuideShell>
      <main className="mx-auto max-w-3xl px-5 py-24">
        <h1 className="text-4xl font-medium">Guide not found</h1>
        <Button asChild className="mt-8">
          <Link to="/integrations">Browse guides</Link>
        </Button>
      </main>
    </GuideShell>
  ),
});

function GuidePage() {
  const { guide } = Route.useRouteContext();
  return <GuideArticle guide={guide} />;
}
