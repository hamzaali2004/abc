import { describe, expect, it } from "vitest";
import {
  engineeringGuides,
  engineeringGuideHead,
  findEngineeringGuide,
  interactiveTools,
} from "@/content/engineering-hub";
import { guideOrigin } from "@/content/automation-guides";

describe("Engineering Hub & SEO Dominator Engine", () => {
  it("contains 10 deep trading stack blueprints and 2 interactive browser tools", () => {
    expect(engineeringGuides).toHaveLength(10);
    expect(interactiveTools).toHaveLength(2);
    expect(new Set(engineeringGuides.map((g) => g.slug)).size).toBe(10);
    expect(findEngineeringGuide("unknown-slug")).toBeUndefined();
  });

  it("includes comprehensive senior engineering sections, dual JSON payloads, edge-case matrix, benchmarks, and 5-item FAQ JSON-LD on every guide", () => {
    for (const guide of engineeringGuides) {
      expect(guide.aiSummary.length).toBeGreaterThan(180);
      expect(guide.failureModes).toHaveLength(3);
      expect(guide.architectureStages).toHaveLength(4);
      expect(guide.edgeCaseMatrix).toHaveLength(5);
      expect(guide.benchmarks).toHaveLength(4);
      expect(guide.securityNotes.length).toBeGreaterThanOrEqual(4);
      expect(Object.keys(guide.webhookPayload).length).toBeGreaterThanOrEqual(5);
      expect(Object.keys(guide.responsePayload).length).toBeGreaterThanOrEqual(5);
      expect(guide.faqs).toHaveLength(5);

      const serializedGuide = JSON.stringify(guide);
      const wordCount = serializedGuide.split(/\s+/).length;
      expect(wordCount).toBeGreaterThanOrEqual(750);

      const head = engineeringGuideHead(guide);
      const expectedUrl = `${guideOrigin}/guides/${guide.slug}`;
      expect(head.links[0]?.href).toBe(expectedUrl);

      const desc = head.meta.find((m) => m.name === "description")?.content ?? "";
      expect(desc.length).toBeGreaterThanOrEqual(120);
      expect(desc.length).toBeLessThanOrEqual(165);

      const script = head.scripts[0];
      expect(script).toBeTruthy();
      const graph = JSON.parse(script!.children)["@graph"] as Array<Record<string, unknown>>;
      expect(graph[0]?.["@type"]).toBe("TechArticle");
      expect(graph[1]?.["@type"]).toBe("BreadcrumbList");
      const faqSchema = graph[2] as { mainEntity: unknown[] };
      expect(graph[2]?.["@type"]).toBe("FAQPage");
      expect(faqSchema.mainEntity).toHaveLength(5);
    }
  });

  it("contains zero em dashes or en dashes across Engineering Hub copy", () => {
    const serialized = JSON.stringify({ engineeringGuides, interactiveTools });
    expect(serialized).not.toContain("—");
    expect(serialized).not.toContain("–");
  });
});
