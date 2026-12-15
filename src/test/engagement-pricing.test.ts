import { describe, expect, it } from "vitest";
import { engagementPricing } from "@/content/engagement-pricing";

describe("Approved engagement terms", () => {
  it("offers the automation teardown for free", () => expect(engagementPricing.teardown).toBe(0));
  it("keeps the 30-day scoping credit window reference", () =>
    expect(engagementPricing.creditWindowDays).toBe(30));
  it("starts pilot workflows at $3,000", () => expect(engagementPricing.pilotFrom).toBe(3000));
  it("starts AI agents at $4,500", () => expect(engagementPricing.agentFrom).toBe(4500));
  it("starts care at $600 per month", () => expect(engagementPricing.careMonthlyFrom).toBe(600));
  it("keeps the intro call free", () => expect(engagementPricing.introCall).toBe(0));
});
