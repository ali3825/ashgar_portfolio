import React from "react";
import Reveal from "./Reveal.jsx";
import { Icon } from "./Icons.jsx";
import { experience, awards } from "../data.js";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container exp-grid">
        <Reveal>
          <span className="eyebrow">Experience & education</span>
          <ul className="exp-list">
            {experience.map((e) => (
              <li key={e.title} className="exp-item">
                <span className="exp-dot" />
                <h3>{e.title}</h3>
                <p className="exp-org">{e.org} · {e.period}</p>
                <ul>
                  {e.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <span className="eyebrow">Hackathons & awards</span>
          <ul className="award-list">
            {awards.map((a) => (
              <li key={a.event + a.year}>
                <span className="award-icon"><Icon.trophy /></span>
                <div>
                  <h4>{a.place} — {a.event}</h4>
                  <p>{a.project} · {a.year}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
