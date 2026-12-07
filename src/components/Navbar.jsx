import React, { useState, useEffect } from "react";
import { Icon } from "./Icons.jsx";
import { navLinks, profile } from "../data.js";
import { asset, goSection } from "../nav.js";

export default function Navbar({ active, scrolled, theme, toggleTheme, openSearch }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    goSection(id);
  };

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#" className="logo" onClick={go("home")} aria-label="Home">
          <span className="logo-mark">{profile.initials}</span>
          <span className="logo-text">{profile.name}</span>
        </a>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Primary">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={go(l.id)}
              className={active === l.id ? "active" : ""}
              aria-current={active === l.id ? "page" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="search-btn" onClick={openSearch} aria-label="Search (Ctrl+K)">
            <Icon.search width={16} height={16} /> <span>Search</span> <kbd>⌘K</kbd>
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme" title="Toggle theme">
            {theme === "dark" ? <Icon.sun /> : <Icon.moon />}
          </button>
          <a className="btn btn-primary btn-sm" href={asset(profile.resume)} target="_blank" rel="noreferrer">
            Résumé
          </a>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <Icon.close /> : <Icon.menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
