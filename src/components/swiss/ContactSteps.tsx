import { engagementPricing } from "@/content/engagement-pricing";

/** What happens after the brief: three printed steps, the first in heat ink. */
const steps = [
  { n: "01", t: "Your brief", d: "Your stack and the bottleneck that costs you most." },
  {
    n: "02",
    t: "Free teardown call",
    d: "A 30-minute discovery call and a free Automation Teardown.",
  },
  {
    n: "03",
    t: "Written plan & fixed quote",
    d: "Scope and price agreed in writing before any work begins.",
  },
] as const;

export function ContactSteps() {
  return (
    <div className="sw-csteps" aria-label="What happens next">
      <p className="sw-csteps-head">
        <i aria-hidden="true" />
        What happens next
      </p>
      <ol>
        {steps.map((s, i) => (
          <li key={s.n} data-on={i === 0 || undefined}>
            <span className="sw-csteps-plate" aria-hidden="true" />
            <span className="sw-csteps-n">{s.n}</span>
            <span className="sw-csteps-t">{s.t}</span>
            <span className="sw-csteps-d">{s.d}</span>
          </li>
        ))}
      </ol>
      <p className="sw-csteps-foot">
        Builds start at ${engagementPricing.pilotFrom.toLocaleString("en-US")}+ · fixed quote in
        writing
      </p>
    </div>
  );
}
