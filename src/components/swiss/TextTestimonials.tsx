import { useEffect, useState } from "react";
import { AssistantWall } from "@/components/ui/assistant-wall";
import { founderTestimonials } from "@/components/FounderVideos";

// AssistantWall reads its messages in thirds (centre column, right columns, left columns);
// each third cycles every founder in a different order so neighbours never repeat.
const order = [0, 1, 2, 3, 4, 2, 3, 4, 0, 1, 4, 0, 1, 2, 3];

/** Founder quotes on the Assistant Wall: the card anatomy kept, the message replaced by the quote. */
function QuoteCard({ i }: { i: number }) {
  const c = founderTestimonials[order[i] ?? 0]!;
  return (
    <div className="sw-qcard">
      <img className="sw-qcard-avatar" src={c.poster} alt="" loading="lazy" />
      <p className="sw-qcard-quote">“{c.quote}”</p>
      <div className="sw-qcard-rule" aria-hidden="true" />
      <p className="sw-qcard-who">
        <b>{c.name}</b>
        <span>{c.title}</span>
      </p>
      <span className="sw-qcard-mark" aria-hidden="true" />
    </div>
  );
}

export function TextTestimonials() {
  // the wall measures the browser and seeds random noise: render it client-side only
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <section id="testimonials" className="sw-quotes" aria-labelledby="quotes-title">
      <div className="sw-shead">
        <p className="eyebrow">In their words</p>
        <h2 id="quotes-title">Don’t take our word for it.</h2>
        <p>
          Founders and trading desks who started with our storefronts and digital platforms, in
          their own words.
        </p>
      </div>
      <div className="sw-quotes-wall sw-raw">
        {ready ? (
          <AssistantWall
            messages={order.map((k) => {
              const c = founderTestimonials[k]!;
              return `${c.name}, ${c.title}: ${c.quote}`;
            })}
            interval={10}
            background="#0e0e0f"
            glow="#ff4f12"
            haze="#ff4f12"
            glass="#4c535b"
            accent="#2a0d03"
            text="#efefec"
            font='"Helvetica Neue", Helvetica, "Nimbus Sans", "FreeSans", Arial, sans-serif'
            badge="imperio"
            renderCard={(i) => <QuoteCard i={i} />}
          />
        ) : null}
      </div>
    </section>
  );
}
