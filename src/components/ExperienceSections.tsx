import { HalftoneWordmark } from "@/components/swiss/HalftoneWordmark";
import { useState } from "react";
import { IntegrationMap } from "@/components/IntegrationMap";

const manual = [
  "Trader pings Discord",
  "Agent opens ticket",
  "Checks MT5 account",
  "Verifies drawdown",
  "Pings risk desk",
  "Waits in queue",
  "Replies",
];
const auto = [
  "Trader pings Discord",
  "Imperio checks MT5 & challenge rules",
  "Risk only handles edge cases",
];

export function ExperienceSections() {
  const [on, setOn] = useState(true);

  return (
    <>
      {/* Before / After: seven steps printed as a track that collapses into one */}
      <section className="sw-ba">
        <div className="sw-ptop">
          <div>
            <p className="eyebrow">Before &amp; after</p>
            <h2 data-reveal>Seven manual handoffs become one.</h2>
          </div>
          <div className="sw-switch" role="group" aria-label="Compare desks">
            {(
              [
                ["Manual Desk", false],
                ["With Imperio", true],
              ] as const
            ).map(([l, v]) => (
              <button key={l} type="button" aria-pressed={on === v} onClick={() => setOn(v)}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="sw-ba-bar" data-on={on || undefined}>
          <div className="sw-ba-track">
            {manual.map((step, i) => {
              // with Imperio: step 1 stays, 2–6 fold into one gated check, 7 becomes edge cases only
              const role = !on
                ? "manual"
                : i === 0
                  ? "start"
                  : i === 1
                    ? "auto"
                    : i === 6
                      ? "end"
                      : "gone";
              const label = !on
                ? step
                : i === 0
                  ? auto[0]
                  : i === 1
                    ? auto[1]
                    : i === 6
                      ? auto[2]
                      : step;
              return (
                <div key={step} className="sw-ba-seg" data-role={role}>
                  <em>{label}</em>
                </div>
              );
            })}
          </div>
          <div className="sw-ba-ticks" aria-hidden="true">
            <span>Ticket in</span>
            <span>{on ? "Resolved" : "Reply sent"}</span>
          </div>
        </div>

        <div className="sw-ba-stats">
          <div>
            <p className="sw-ba-label">Handoffs</p>
            <p key={on ? "on" : "off"} className="sw-ba-num sw-roll">
              {on ? "1" : "7"}
            </p>
            <p className="sw-ba-sub">{on ? "1 gated check" : "7 manual steps"}</p>
          </div>
          <div>
            <p className="sw-ba-label">Team time</p>
            <p key={on ? "won" : "woff"} className="sw-ba-word sw-roll">
              {on ? "Edge cases only" : "Every single ticket"}
            </p>
          </div>
        </div>
      </section>

      <IntegrationMap />
    </>
  );
}

export function GiantWordmark() {
  return (
    <div
      data-scroll-stage="wordmark"
      className="wordmark-stage ink pointer-events-none select-none overflow-hidden bg-background px-5 pt-4 pb-2 text-foreground md:px-6"
    >
      <p className="wordmark text-center font-['Funnel_Display'] text-[22vw] font-medium leading-[0.8]">
        imperio
        <HalftoneWordmark text="imperio" />
      </p>
    </div>
  );
}
