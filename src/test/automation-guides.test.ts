import { describe, expect, it } from "vitest";
import {
  guides,
  findGuide,
  guideClusters,
  guideHead,
  guideOrigin,
} from "@/content/automation-guides";

describe("Published trading and fintech vertical playbooks", () => {
  it("identifies every article with a self-referencing canonical and consistent structured-data URL", () => {
    for (const guide of guides) {
      const head = guideHead(guide);
      const expectedUrl = `https://imperioautomation.com${guide.slug}`;
      expect(head.links[0]?.href).toBe(expectedUrl);
      const script = head.scripts[0];
      if (!script) throw new Error("Article schema is missing");
      const graph = JSON.parse(script.children)["@graph"];
      expect(graph[0].url).toBe(expectedUrl);
      expect(graph[0].image).toBe(`${guideOrigin}/og-image.png`);
      expect(graph[0].publisher.name).toBe("Imperio Automation");
      expect(graph[0].publisher["@id"]).toBe(guideOrigin + "/#organization");
      expect(graph[0]).not.toHaveProperty("datePublished");
      expect(graph[2]["@type"]).toBe("FAQPage");
      expect(graph[2].mainEntity.length).toBeGreaterThanOrEqual(3);
      const desc = head.meta.find((m) => m.name === "description")?.content ?? "";
      expect(desc.length).toBeGreaterThanOrEqual(110);
      expect(desc.length).toBeLessThanOrEqual(165);
    }
  });

  it("groups all 21 trading and fintech workflows into the 5 approved Industries columns", () => {
    const entries = guideClusters.flatMap((cluster) => cluster.guides);
    expect(guideClusters.map((c) => c.label)).toEqual([
      "Prop Trading Firms",
      "Forex & Crypto Brokerages",
      "Fintech & Payments",
      "Trading Operations",
      "Platform Ecosystems",
    ]);
    expect(entries).toHaveLength(21);
    expect(new Set(entries.map((guide) => guide.key)).size).toBe(21);
    expect(entries.map((guide) => guide.key).sort()).toEqual(
      guides.map((guide) => guide.key).sort(),
    );
  });

  it("contains zero generic legacy industries anywhere in guide content", () => {
    const serialized = JSON.stringify(guides).toLowerCase();
    for (const banned of [
      "real estate",
      "hvac",
      "dental",
      "medical",
      "law firm",
      "logistics",
      "roofing",
    ]) {
      expect(serialized).not.toContain(banned);
    }
    expect(findGuide("not-a-guide")).toBeUndefined();
  });

  it("retains complete multi-section drafts and valid related destinations for every page", () => {
    for (const guide of guides) {
      expect(guide.sections.length).toBeGreaterThanOrEqual(9);
      expect(guide.sections.every((section) => section.body.length > 0)).toBe(true);
      expect(guide.related).toHaveLength(3);
      for (const related of guide.related) {
        expect(findGuide(related.slug)?.slug).toBe(`/integrations/${related.slug}`);
        expect(related.slug).not.toBe(guide.key);
      }
    }
  });
});
