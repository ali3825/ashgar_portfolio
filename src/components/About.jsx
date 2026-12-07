import React from "react";
import Reveal from "./Reveal.jsx";
import { about } from "../data.js";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal direction="up">
          <span className="eyebrow">About</span>
          <h2 className="about-title">{about.title}</h2>
          <div className="about-text">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="card facts">
          {about.facts.map((f) => (
            <div key={f.label} className="fact">
              <span className="fact-label">{f.label}</span>
              <p>{f.value}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
