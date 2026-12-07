import React from "react";
import Reveal from "./Reveal.jsx";
import { notes } from "../data.js";

export default function Notes() {
  return (
    <section id="notes" className="section">
      <div className="container">
        <Reveal className="note-box">
          <span className="eyebrow">Notes</span>
          <p>{notes.message} {notes.topics.length > 0 && <>Write-ups planned on {notes.topics.join(", ").toLowerCase()}.</>}</p>
        </Reveal>
      </div>
    </section>
  );
}
