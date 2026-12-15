import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import {
  sitemapStaticPaths,
  sitemapXML,
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  type SitemapEntry,
} from "@/lib/sitemap";
import { guides, guideOrigin } from "@/content/automation-guides";
import { engineeringGuides } from "@/content/engineering-hub";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));

        const integrationRouteId = "/integrations/$slug";
        if (isSitemapRouteIncluded(router.routesById[integrationRouteId])) {
          for (const guide of guides) {
            const location = router.buildLocation({
              to: "/integrations/$slug",
              params: { slug: guide.key },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, integrationRouteId);
            if (path) entries.push({ path });
          }
        }

        const engineeringRouteId = "/guides/$slug";
        if (isSitemapRouteIncluded(router.routesById[engineeringRouteId])) {
          for (const guide of engineeringGuides) {
            const location = router.buildLocation({
              to: "/guides/$slug",
              params: { slug: guide.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, engineeringRouteId);
            if (path) entries.push({ path });
          }
        }

        if (!entries.length) return new Response("No public pages included", { status: 404 });
        return new Response(sitemapXML(guideOrigin, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
