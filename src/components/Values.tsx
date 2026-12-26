import React from "react";
import '../assets/styles/Values.scss';

/**
 * What I bring and what I uphold, side by side.
 *
 * Two columns of four, each item a short bold line and one sentence under it,
 * on the same hairline rules as the rest of the page. The left column is what
 * someone gets by working with me; the right is what I will not trade away.
 */

type Item = { title: string; body: string };

const BRING: Item[] = [
  { title: "Agentic systems that finish the job", body: "Multi-agent pipelines with hard limits, fallbacks and a clear point where they stop." },
  { title: "Answers you can check", body: "Retrieval grounded in real sources, with every citation verified before anyone sees it." },
  { title: "The whole path to production", body: "APIs, databases, Docker, Azure, Terraform and CI/CD, not just the model in a notebook." },
  { title: "Evaluation from day one", body: "Test sets, automatic scoring and hundreds of tests before anything ships." },
];

const UPHOLD: Item[] = [
  { title: "Honest over impressive", body: "A system should say what it doesn\u2019t know rather than guess with confidence." },
  { title: "Safety before speed", body: "In healthcare, a wrong answer costs far more than a slow one." },
  { title: "Privacy by design", body: "Each client\u2019s data kept separate, and consent handled properly from the start." },
  { title: "Work that lasts", body: "Built to keep running after the demo, and clear enough for whoever picks it up next." },
];

function Column({ heading, items }: { heading: string; items: Item[] }) {
  return (
    <div className="values-col">
      <h3 className="values-heading">{heading}</h3>
      <ul className="values-list">
        {items.map((it) => (
          <li key={it.title}>
            <strong>{it.title}</strong>
            <span>{it.body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Values() {
  return (
    <section className="values" id="values">
      <div className="mn-wrap">
        <p className="mn-slug">How I work</p>
        <h2 className="values-title">What I bring, what I uphold</h2>

        <div className="values-grid">
          <Column heading="What I bring" items={BRING} />
          <Column heading="What I uphold" items={UPHOLD} />
        </div>
      </div>
    </section>
  );
}

export default Values;
