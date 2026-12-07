/** Hash routes: "#/projects" (all) and "#/projects/<slug>" (case study). Anything else is the home page. */
export function parseRoute() {
  const m = window.location.hash.match(/^#\/projects(?:\/([^/?#]+))?/);
  if (!m) return { page: "home" };
  return m[1] ? { page: "project", slug: decodeURIComponent(m[1]) } : { page: "projects" };
}

/** Scroll to a section on the home page, navigating back home first if needed. */
export function goSection(id) {
  if (parseRoute().page === "home") {
    if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.hash = id === "home" ? "" : `#${id}`;
  }
}

/** Resolve a file in /public respecting Vite's base path. */
export const asset = (p) => `${import.meta.env.BASE_URL}${p}`;

/** Render **bold** markers in plain strings. */
export function richText(str) {
  return str.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? { bold: true, text: part.slice(2, -2), key: i } : { bold: false, text: part, key: i }
  );
}
