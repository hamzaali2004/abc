// Approved commercial terms shared by pricing cards and scoping answers.
export const engagementPricing = {
  teardown: 0,
  creditWindowDays: 30,
  pilotFrom: 3000,
  agentFrom: 4500,
  careMonthlyFrom: 600,
  introCall: 0,
} as const;

export const scopingAnswer = `Send your project brief first. The Automation Teardown and 30-minute discovery call are free. We map your bottlenecks and deliver a written blueprint before you commit. Pilot workflows start at $${engagementPricing.pilotFrom.toLocaleString("en-US")}+; AI agents start at $${engagementPricing.agentFrom.toLocaleString("en-US")}+. Internal tools and systems integrations are custom-scoped with a fixed quote in writing before work begins.`;
