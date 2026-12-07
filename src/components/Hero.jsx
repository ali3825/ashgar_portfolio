import React from "react";
import Particles from "./Particles.jsx";
import Media from "./Media.jsx";
import { Icon } from "./Icons.jsx";
import { profile } from "../data.js";
import { asset, goSection } from "../nav.js";
import { useTypewriter } from "../hooks.js";

export default function Hero() {
  const typed = useTypewriter(profile.typed);

  return (
    <section id="home" className="hero">
      <Particles />
      <div className="hero-glow hero-glow-1" />
      <div className="hero-glow hero-glow-2" />

      <div className="container hero-grid">
        <div className="hero-inner">
          {profile.available && (
            <div className="badge fade-up" style={{ animationDelay: "0ms" }}>
              <span className="pulse-dot" /> {profile.availableText}
            </div>
          )}

          <h1 className="hero-title fade-up" style={{ animationDelay: "100ms" }}>
            {profile.name}
          </h1>
          <p className="hero-headline fade-up" style={{ animationDelay: "160ms" }}>
            {profile.headline}
          </p>

          <p className="hero-role fade-up" style={{ animationDelay: "240ms" }}>
            I <span className="typed">{typed}</span>
            <span className="caret" />
          </p>

          <p className="hero-tagline fade-up" style={{ animationDelay: "320ms" }}>
            {profile.tagline}
          </p>

          <div className="hero-cta fade-up" style={{ animationDelay: "400ms" }}>
            <a href={asset(profile.resume)} className="btn btn-primary" target="_blank" rel="noreferrer">
              View résumé <Icon.arrowRight width={18} height={18} />
            </a>
            <a href="#contact" className="btn btn-ghost" onClick={(e) => { e.preventDefault(); goSection("contact"); }}>
              Get in touch
            </a>
            <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="social">
              <Icon.github />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social">
              <Icon.linkedin />
            </a>
          </div>

          <ul className="achievements fade-up" style={{ animationDelay: "480ms" }}>
            {profile.achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

        <div className="portrait fade-up" style={{ animationDelay: "250ms" }}>
          <div className="portrait-frame">
            <Media
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              className="portrait-img"
              fallback={<div className="portrait-fallback">{profile.initials}</div>}
            />
          </div>
          <span className="portrait-loc">
            <Icon.pin width={14} height={14} /> {profile.location}
          </span>
        </div>
      </div>
    </section>
  );
}
