import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapPathForLocation, sitemapXML } from "@/lib/sitemap";
import { guides, guideOrigin } from "@/content/automation-guides";
import { engineeringGuides } from "@/content/engineering-hub";
import { contactEndpoint, contactFormId, contactSchema } from "@/lib/contact";

describe("Search discovery and contact destination", () => {
  it("includes home, directories, tools, 21 vertical playbooks and 10 Engineering Hub blueprints without fabricated dates", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = sitemapStaticPaths(router);
    expect(paths).toContain("/");
    expect(paths.some((path) => path.replace(/\/$/, "") === "/integrations")).toBe(true);
    expect(paths.some((path) => path.replace(/\/$/, "") === "/guides")).toBe(true);
    expect(paths).toContain("/tools/prop-firm-roi-calculator");
    expect(paths).toContain("/tools/payout-risk-simulator");
    expect(paths).toContain("/contact");
    for (const guide of guides) {
      const location = router.buildLocation({
        to: "/integrations/$slug",
        params: { slug: guide.key },
        search: () => ({}),
        hash: "",
      });
      expect(sitemapPathForLocation(router, location, "/integrations/$slug")).toBe(guide.slug);
      paths.push(guide.slug);
    }
    for (const guide of engineeringGuides) {
      const location = router.buildLocation({
        to: "/guides/$slug",
        params: { slug: guide.slug },
        search: () => ({}),
        hash: "",
      });
      expect(sitemapPathForLocation(router, location, "/guides/$slug")).toBe(
        `/guides/${guide.slug}`,
      );
      paths.push(`/guides/${guide.slug}`);
    }
    const xml = sitemapXML(
      guideOrigin,
      paths.map((path) => ({ path })),
    );
    expect(xml.match(/<loc>/g)).toHaveLength(37);
    expect(xml).toContain("<loc>https://imperioautomation.com/</loc>");
    expect(xml).toContain("<loc>https://imperioautomation.com/guides</loc>");
    expect(xml).toContain(
      "<loc>https://imperioautomation.com/tools/prop-firm-roi-calculator</loc>",
    );
    expect(xml).toContain("<loc>https://imperioautomation.com/tools/payout-risk-simulator</loc>");
    expect(xml).not.toContain("imperio-automation-showcase.lovable.app");
    expect(xml).not.toContain("<lastmod>");
    expect(xml).not.toContain("/sitemap.xml</loc>");
  });
  it("uses the requested Web3Forms submission destination and public access key", () => {
    expect(contactEndpoint).toBe("https://api.web3forms.com/submit");
    expect(contactFormId).toBe("5b4ae6df-586b-429e-a27c-2a45b0e29ab4");
  });
  it("rejects blank or invalid contacts and accepts email, WhatsApp, or Telegram", () => {
    expect(contactSchema.safeParse({ name: " ", email: "bad", message: " " }).success).toBe(false);
    expect(
      contactSchema.safeParse({
        name: "Example",
        email: "example@example.com",
        message: "Automate our payout pre-audits",
      }).success,
    ).toBe(true);
    expect(
      contactSchema.safeParse({
        name: "Example",
        email: "+1 555 234 5678",
        message: "24/7 Discord trader support",
      }).success,
    ).toBe(true);
    expect(
      contactSchema.safeParse({
        name: "Example",
        email: "@founder_desk",
        message: "MT5 + TradeLocker integration",
      }).success,
    ).toBe(true);
  });
});
