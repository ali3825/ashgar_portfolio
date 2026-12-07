import React, { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icons.jsx";
import { navLinks, projects, profile } from "../data.js";
import { asset, goSection } from "../nav.js";

/** ⌘K / Ctrl+K quick navigation. */
export default function CommandPalette({ open, setOpen, toggleTheme }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(
    () => [
      ...navLinks.map((l) => ({ label: `Go to ${l.label}`, group: "Sections", run: () => goSection(l.id) })),
      ...projects.map((p) => ({ label: p.title, group: "Projects", run: () => (window.location.hash = `#/projects/${p.slug}`) })),
      { label: "Open résumé", group: "Actions", run: () => window.open(asset(profile.resume), "_blank") },
      { label: "Send an email", group: "Actions", run: () => (window.location.href = `mailto:${profile.email}`) },
      { label: "GitHub", group: "Actions", run: () => window.open(profile.socials.github, "_blank") },
      { label: "LinkedIn", group: "Actions", run: () => window.open(profile.socials.linkedin, "_blank") },
      { label: "Toggle theme", group: "Actions", run: toggleTheme },
    ],
    [toggleTheme]
  );

  const results = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setIdx(0), [q]);

  if (!open) return null;

  const run = (item) => {
    setOpen(false);
    setTimeout(item.run, 120);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter" && results[idx]) run(results[idx]);
  };

  return (
    <div className="palette-backdrop" onMouseDown={() => setOpen(false)}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Search" onMouseDown={(e) => e.stopPropagation()}>
        <div className="palette-input">
          <Icon.search />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKeyDown} placeholder="Search sections, projects, actions…" aria-label="Search" />
          <kbd>Esc</kbd>
        </div>
        <ul className="palette-list">
          {results.length === 0 && <li className="palette-empty">No results</li>}
          {results.map((r, i) => (
            <li key={r.group + r.label}>
              <button className={i === idx ? "sel" : ""} onMouseEnter={() => setIdx(i)} onClick={() => run(r)}>
                <span>{r.label}</span>
                <small>{r.group}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
