import React from "react";
import '../assets/styles/Statement.scss';

/**
 * The statement.
 *
 * Reveal is handled centrally in Motion.tsx, matching the reference: the
 * headline moves 20px, the paragraph 10px, both once. An earlier version split
 * this into individual words on a scrubbed timeline — that was my invention,
 * not something the reference does, and it drew attention to the effect
 * instead of the sentence.
 */
const PILLARS = [
  {
    title: "Agentic pipelines",
    body: "Multi-agent state machines in LangGraph that know when to stop and hand off.",
  },
  {
    title: "Retrieval that cites",
    body: "RAG grounded in your documents, with every claim traced back to a source.",
  },
  {
    title: "Vision and deployment",
    body: "Models shipped with the APIs, databases and cloud setup that keep them alive.",
  },
];

function Statement() {
  return (
    <section className="statement" id="statement">
      <div className="mn-wrap">
        <p className="mn-slug statement-slug">What I do</p>

        <h2 className="mn-huge statement-head">
          Built for the real world, where being wrong matters.
        </h2>

        <div className="statement-body">
          <p>
            Most of my work has been in healthcare, where a confident wrong
            answer is worse than no answer. So I build systems that cite where
            they got things from, say what they don&rsquo;t know, and keep
            running after the demo.
          </p>
          <p>
            Healthcare is where the problems found me, not the limit of what I
            want to build. I&rsquo;ve also shipped scoring models on DeFi data
            and on-device vision for retail.
          </p>
        </div>

        <ul className="statement-pillars">
          {PILLARS.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Statement;
