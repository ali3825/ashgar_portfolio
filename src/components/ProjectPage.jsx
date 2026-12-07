import React from "react";
import Media from "./Media.jsx";
import { Icon } from "./Icons.jsx";
import { projects } from "../data.js";
import { richText } from "../nav.js";

function Rich({ text }) {
  return richText(text).map((t) => (t.bold ? <strong key={t.key}>{t.text}</strong> : <React.Fragment key={t.key}>{t.text}</React.Fragment>));
}

function Section({ id, title, children }) {
  return (
    <section id={`cs-${id}`} className="cs-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

const List = ({ items }) => (
  <ul className="cs-list">
    {items.map((it, i) => (
      <li key={i}><Rich text={it} /></li>
    ))}
  </ul>
);

export default function ProjectPage({ slug }) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];

  if (!p) {
    return (
      <section className="section page-top">
        <div className="container">
          <a href="#/projects" className="back-link"><Icon.arrowLeft width={16} height={16} /> All projects</a>
          <h1 className="page-title">Project not found</h1>
        </div>
      </section>
    );
  }

  const next = projects[(idx + 1) % projects.length];

  const toc = [
    p.overview && ["overview", "Overview"],
    p.problem && ["problem", "The problem"],
    p.role?.length && ["role", "My role"],
    p.architecture?.length && ["architecture", "Architecture"],
    p.challenges?.length && ["challenges", "Challenges"],
    p.results?.length && ["results", "Results"],
    p.screenshots?.length && ["shots", "Screenshots & demo"],
  ].filter(Boolean);

  const jump = (id) => (e) => {
    e.preventDefault();
    document.getElementById(`cs-${id}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <article className="page-top">
      <div className="container">
        <a href="#/projects" className="back-link"><Icon.arrowLeft width={16} height={16} /> All projects</a>

        <div className="pills cs-pills">
          {p.categories.map((c, i) => (
            <span key={c} className={`pill ${i === 0 ? "pill-accent" : ""}`}>{c}</span>
          ))}
        </div>
        <h1 className="page-title">{p.title}</h1>
        <p className="cs-sub">{p.subtitle}</p>

        <div className="cs-actions">
          <span className="outcome-badge"><Icon.trophy width={16} height={16} /> {p.outcome}</span>
        </div>
        <div className="cs-actions">
          {p.github && (
            <a className="btn btn-ghost" href={p.github} target="_blank" rel="noreferrer">
              <Icon.github width={18} height={18} /> Source code
            </a>
          )}
          {p.live && (
            <a className="btn btn-ghost" href={p.live} target="_blank" rel="noreferrer">
              <Icon.external width={18} height={18} /> Live demo
            </a>
          )}
        </div>

        <div className="cs-hero">
          <Media src={p.image} alt={`${p.title} preview`} className="cs-hero-img" fallback={<div className="cs-hero-empty" />} />
        </div>

        <div className="cs-layout">
          <div className="cs-main">
            {p.overview && (
              <Section id="overview" title="Overview"><p><Rich text={p.overview} /></p></Section>
            )}
            {p.problem && (
              <Section id="problem" title="The problem"><p><Rich text={p.problem} /></p></Section>
            )}
            {p.role?.length > 0 && <Section id="role" title="My role"><List items={p.role} /></Section>}
            {p.architecture?.length > 0 && <Section id="architecture" title="Architecture"><List items={p.architecture} /></Section>}
            {p.challenges?.length > 0 && <Section id="challenges" title="Challenges"><List items={p.challenges} /></Section>}
            {p.results?.length > 0 && <Section id="results" title="Results"><List items={p.results} /></Section>}
            {p.screenshots?.length > 0 && (
              <Section id="shots" title="Screenshots & demo">
                <div className="shots">
                  {p.screenshots.map((s) => (
                    <figure key={s.src}>
                      <Media src={s.src} alt={s.caption || ""} className="shot" fallback={<div className="shot shot-empty" />} />
                      {s.caption && <figcaption>{s.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </Section>
            )}

            <a href={`#/projects/${next.slug}`} className="next-project">
              <span>Next project</span>
              <strong>{next.title} <Icon.arrowRight width={18} height={18} /></strong>
            </a>
          </div>

          <aside className="cs-side">
            <div className="side-block">
              <span className="side-label">When</span>
              <p className="side-when">{p.when}</p>
            </div>
            <div className="side-block">
              <span className="side-label">Tech stack</span>
              <ul className="stack">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="side-block">
              <span className="side-label">On this page</span>
              <nav className="toc">
                {toc.map(([id, label]) => (
                  <a key={id} href={`#cs-${id}`} onClick={jump(id)}>{label}</a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
