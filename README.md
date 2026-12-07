# Md Ashgar Ali — React Portfolio

A fast, responsive, animated developer portfolio built with **React 18 + Vite** — no UI libraries, just clean CSS.

## Features

- Dark / light theme (remembers choice, respects system preference)
- Interactive particle-network hero with typewriter intro
- Scroll-spy navbar, scroll progress bar, reveal-on-scroll animations
- Animated stats counters and skill bars
- Filterable project cards with 3D tilt + cursor spotlight
- Timeline for experience & education
- Validated contact form (opens the visitor's mail client; easy to swap for Formspree/EmailJS)
- Accessible (semantic HTML, focus styles, ARIA, `prefers-reduced-motion`)

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the build
```

## Make it yours

**Everything is driven by one file: `src/data.js`.** Change your name, bio, skills, projects, experience and social links there.

- Colours: edit the `--accent*` variables at the top of `src/styles.css`
- Resume: drop `resume.pdf` into `/public` and set `resume: "/resume.pdf"` in `data.js`
- Contact form: replace the `onSubmit` logic in `src/components/Contact.jsx` with a `fetch()` to your form backend

## Deploy

- **Vercel / Netlify:** import the repo — build command `npm run build`, output `dist`
- **GitHub Pages:** run `npm run build` and publish the `dist` folder (the config already uses a relative base path)

## Add your photo, projects and résumé

- Photo: `public/portrait.jpg` (shown in the hero; initials appear if missing)
- Résumé: `public/resume.pdf`
- Project covers / screenshots: `public/projects/<slug>.png` — see `src/data.js`
- Each project opens a full case-study page at `#/projects/<slug>`; edit its text in `src/data.js`
