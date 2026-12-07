import React from "react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { skills } from "../data.js";

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow="Toolbox" title="What I work with" subtitle="From firmware to the cloud — the languages, frameworks and tools behind my projects." />

        <div className="toolbox">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 90} className="card tool-card">
              <h3>{group.category}</h3>
              <ul className="chips">
                {group.items.map((s) => (
                  <li className="chip" key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
