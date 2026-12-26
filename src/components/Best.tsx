import React from "react";
import '../assets/styles/Best.scss';

/**
 * The work worth a whole section each.
 *
 * Built from the page's own parts (the display headline, the statement's body
 * size, hairline rules and pills) so it reads as part of the same page rather
 * than a new component dropped in. "Best" carries the display size; each
 * project under it is a step down.
 *
 * Each point leads with its subject, set in ink, and the rest in the body
 * colour, so the list can be scanned down its left edge.
 */

type Work = {
  name: string;
  meta: string;
  summary: string;
  points: { lead: string; rest: string }[];
  stack: string[];
};

const WORK: Work[] = [
  {
    name: "CareSync",
    meta: "Ve Lyra Labs \u00b7 Mar 2026 \u2013 Present",
    summary: "A multi-tenant B2B AI platform that brings healthcare records, scheduling, diagnostics, pharmacy and AI research into one system. It\u2019s live on Azure, and each client\u2019s data is kept separate.",
    points: [
      { lead: "MedAssist, an agentic research assistant", rest: "a ReAct agent on MedGemma that chooses from 8 MCP tools (PubMed, openFDA, ClinicalTrials.gov) and returns evidence-graded answers with verified citations." },
      { lead: "Custom evidence re-ranker", rest: "scores each study by GRADE quality \u00d7 population fit, using rules plus an LLM judge." },
      { lead: "Safety built in", rest: "citations checked against NCBI and CrossRef, retracted papers flagged, and fallbacks at every layer." },
      { lead: "AI diagnostic tool", rest: "built the first version, a MedGemma pipeline over DICOM scans that produces heatmaps and PDF reports." },
      { lead: "Platform backend", rest: "FastAPI services that connect all the modules, with secure sign-in and DPDP-aligned consent." },
      { lead: "Cloud", rest: "moved the platform from GCP to Azure, with Docker, Terraform and CI/CD." },
      { lead: "Quality", rest: "a 23-case evaluation set and more than 300 automated tests." },
    ],
    stack: ["Python", "FastAPI", "MedGemma", "AutoGen", "LangChain", "MCP", "FHIR", "Azure"],
  },
  {
    name: "Agentic AI Drug Discovery",
    meta: "Academic project \u00b7 built with a teammate",
    summary: "A multi-agent pipeline that takes a cancer study and returns a ranked shortlist of candidate drug compounds, with a written report explaining the reasoning behind each one.",
    points: [
      { lead: "10-agent LangGraph state machine", rest: "the agents handle study resolution, target hunting, structure retrieval, baselines, molecule generation, docking, ADMET scoring, RL feedback, molecular dynamics and reporting. They share one state object instead of calling each other directly." },
      { lead: "Real multi-omics data", rest: "genomics, transcriptomics, proteomics and clinical data come from cBioPortal. In one breast-cancer run that covered 1,084 samples and 231 genes, and the pipeline prioritized 10 candidate targets." },
      { lead: "Structures and baselines", rest: "experimental structures come from RCSB PDB, with AlphaFold predictions as a fallback, and known ChEMBL actives serve as baselines, so generated molecules are compared against real drugs." },
      { lead: "Generative chemistry", rest: "a pretrained PyTorch model generates new molecules, which are docked against the targets and scored for ADMET with RDKit." },
      { lead: "Self-stopping RL loop", rest: "reinforcement-learning refinement exits early once reward improves by less than 5%, and expensive molecular dynamics only runs when requested." },
      { lead: "Full-stack app", rest: "a FastAPI backend tracks runs in Redis and streams progress over WebSockets to a Next.js dashboard." },
    ],
    stack: ["LangGraph", "LangChain", "PyTorch", "RDKit", "FastAPI", "Redis", "Next.js", "TypeScript"],
  },
];

function Best() {
  return (
    <section className="best" id="best">
      <div className="mn-wrap">
        <h2 className="mn-huge best-title">Best</h2>

        {WORK.map((w) => (
          <article className="best-item" key={w.name}>
            <div className="best-head">
              <h3 className="best-name">{w.name}</h3>
              <p className="best-meta">{w.meta}</p>
            </div>

            <p className="best-summary">{w.summary}</p>

            <ul className="best-points">
              {w.points.map((p) => (
                <li key={p.lead}>
                  <strong>{p.lead}:</strong> {p.rest}
                </li>
              ))}
            </ul>

            <div className="best-stack">
              <p className="best-stack-label">Stack</p>
              <ul>
                {w.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Best;
