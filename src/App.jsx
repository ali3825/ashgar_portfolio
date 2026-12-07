import React, { useCallback, useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects, { AllProjects } from "./components/Projects.jsx";
import ProjectPage from "./components/ProjectPage.jsx";
import Experience from "./components/Experience.jsx";
import Notes from "./components/Notes.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import { navLinks, profile, projects } from "./data.js";
import { useScrollProgress, useScrollSpy } from "./hooks.js";
import { parseRoute } from "./nav.js";

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "dark");
  const [route, setRoute] = useState(parseRoute);
  const [searchOpen, setSearchOpen] = useState(false);
  const ids = useMemo(() => navLinks.map((l) => l.id), []);
  const spy = useScrollSpy(ids);
  const { progress, scrolled } = useScrollProgress();
  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }, [theme]);

  // hash routing
  useEffect(() => {
    const onHash = () => setRoute(parseRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // scroll handling + document title on route change
  useEffect(() => {
    if (route.page === "home") {
      document.title = `${profile.name} — ${profile.role}`;
      const id = window.location.hash.replace("#", "");
      setTimeout(() => {
        const el = id && document.getElementById(id);
        if (el) el.scrollIntoView();
        else if (!id) window.scrollTo(0, 0);
      }, 0);
    } else {
      const p = route.page === "project" ? projects.find((x) => x.slug === route.slug) : null;
      document.title = p ? `${p.title} — ${profile.name}` : `Projects — ${profile.name}`;
      window.scrollTo(0, 0);
    }
  }, [route]);

  const active = route.page === "home" ? spy : "projects";

  return (
    <>
      <a href="#about" className="skip-link">Skip to content</a>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <Navbar active={active} scrolled={scrolled} theme={theme} toggleTheme={toggleTheme} openSearch={() => setSearchOpen(true)} />
      <main>
        {route.page === "home" && (
          <>
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Experience />
            <Notes />
            <Contact />
          </>
        )}
        {route.page === "projects" && <AllProjects />}
        {route.page === "project" && <ProjectPage slug={route.slug} />}
      </main>
      <Footer />
      <CommandPalette open={searchOpen} setOpen={setSearchOpen} toggleTheme={toggleTheme} />
    </>
  );
}
