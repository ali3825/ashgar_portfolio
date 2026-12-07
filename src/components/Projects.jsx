import React from "react";
import Reveal from "./Reveal.jsx";
import Media from "./Media.jsx";
import { Icon } from "./Icons.jsx";
import { projects } from "../data.js";

export function ProjectCard({ p, index = 0 }) {
  return (
    <Reveal delay={(index % 2) * 90} className="pcard-wrap">
      <a href={`#/projects/${p.slug}`} className="pcard" aria-label={`${p.title} — open case study`}>
        <div className="pcard-cover">
          <Media
            src={p.image}
            alt=""
            className="pcard-img"
            fallback={
              <div className={`cover-fallback cover-${index % 3}`}>
                <span>{p.title}</span>
              </div>
            }
          />
        </div>
        <div className="pcard-body">
          <div className="pills">
            {p.categories.map((c, i) => (
              <span key={c} className={`pill ${i === 0 ? "pill-accent" : ""}`}>{c}</span>
            ))}
          </div>
          <h3>{p.title}</h3>
          <p className="pcard-desc">{p.description}</p>
          <p className="pcard-outcome"><Icon.trophy width={15} height={15} /> {p.outcome}</p>
          <p className="pcard-stack">{p.tags.join(" · ")}</p>
          <span className="pcard-arrow" aria-hidden="true"><Icon.arrowUpRight width={18} height={18} /></span>
        </div>
      </a>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="head-row">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2 className="about-title">Projects that put people first.</h2>
            <p className="head-sub">Each project has a full case study covering the problem, my role, architecture and results.</p>
          </div>
          <a href="#/projects" className="btn btn-ghost">All projects <Icon.arrowRight width={16} height={16} /></a>
        </Reveal>

        <div className="pgrid">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Page listing every project (#/projects). */
export function AllProjects() {
  return (
    <section className="section page-top">
      <div className="container">
        <a href="#projects" className="back-link"><Icon.arrowLeft width={16} height={16} /> Back to home</a>
        <span className="eyebrow">All projects</span>
        <h1 className="page-title">Everything I've built.</h1>
        <div className="pgrid" style={{ marginTop: 40 }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
