// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE ONLY — everything on the site is driven by it.
//
//  IMAGES (optional) — drop files into /public and the site picks them up:
//    public/portrait.jpeg               → your photo in the hero
//    public/projects/<slug>.png         → project cover (set `image` below)
//    public/projects/<slug>-1.png ...   → screenshots (set in `screenshots`)
//  If a file is missing, a clean placeholder is shown instead.
//
//  Case-study text supports **bold** for emphasis.
//  Search this file for "TODO" to find anything still to fill in.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Md Ashgar Ali",
  short: "Ashgar",
  initials: "MA",
  role: "Software Engineer",
  headline: "I build reliable, user-focused software that solves real problems.",
  typed: [
    "build full-stack web apps.",
    "design clean, scalable backends.",
    "care about security and performance.",
    "turn ideas into shipped products.",
  ],
  tagline:
    "Full-stack engineer working across React, Node.js, Python and AI-assisted tooling. I recently built an agentic UX validator as an intern at o9 Solutions.",
  location: "Bengaluru, India",
  email: "ashgarali3825@gmail.com",
  phone: "+91 9065394364",
  resume: "resume.pdf", // place your resume.pdf inside /public
  portrait: "portrait.jpeg", // place your photo inside /public
  available: true,
  availableText: "Open to Frontend, Full-Stack and SDE roles",
  socials: {
    github: "https://github.com/ali3825",
    linkedin: "https://www.linkedin.com/in/ashgar-shaikh/",
  },
  achievements: ["AI-UX Engineering Intern, o9 Solutions Management", "CGPA: 8.7/10"],
};

export const about = {
  title: "Engineering software that people actually enjoy using.",
  paragraphs: [
    "I'm Ashgar, a Computer Science graduate from SJB Institute of Technology in Bengaluru. I work across the MERN stack and enjoy the problems that sit between a clean interface and a dependable backend, like real-time updates, concurrency and access control.",
    "I like systems that stay correct under pressure. In SeatSure, I used atomic MongoDB operations so that 20+ simultaneous requests for one seat produced exactly one booking. In Bolo, I built a live speech-to-text pipeline that streams microphone audio over WebSockets. At o9, I designed a hybrid deterministic + LLM pipeline, where exact checks run as plain lookups and a model is used only for subjective calls, which keeps results fast, cheap and trustworthy.",
    "I'm looking for Frontend Developer, Full-Stack Engineer and SDE roles where I can ship real products and keep learning from a strong team.",
  ],
  facts: [
    { label: "Based in", value: "Bengaluru, India" },
    { label: "Studying", value: "B.E. in Computer Science & Engineering, SJB Institute of Technology · 2022–2026" },
    { label: "Focus", value: "Full-stack web, AI engineering" },
    { label: "Volunteering", value: "30+ hours teaching digital literacy to school students" },
  ],
};

export const projects = [
  {
    slug: "project-one",
    title: "SeatSure",
    subtitle: "Real-time event ticket booking with live seat maps, QR entry and role-based access for students, organisers and admins.",
    description:
      "Full-stack seat reservation platform that prevents double-booking with atomic database operations and updates every seat map live over WebSockets.",
    outcome: "Zero double-bookings under 20+ concurrent requests",
    categories: ["Web", "Full-Stack"],
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "Socket.IO"],
    when: "2026",
    github: "https://github.com/ali3825/seatsure",
    live: "https://seatsure-wkdc.onrender.com/",
    image: "public/seat metrix.png",
    overview:
      "SeatSure lets students pick and book seats for events in real time, while organisers manage events and admins oversee the platform. Bookings are confirmed with QR-based entry, and seat availability stays in sync across every open browser.",
    problem:
      "Ticket booking breaks down when many people chase the same seat at once: two buyers can end up with the same seat, and stale seat maps send people to seats that are already gone. I set out to build a booking flow where a seat can only ever be held by one person, and where every user sees the true state without refreshing.",
    role: [
      "Built the **full-stack platform** with separate student, organiser and admin roles, covering live seat selection, booking and **QR-based entry**.",
      "Designed the **concurrency-safe booking logic** using atomic MongoDB operations and a TTL index for expiring holds.",
      "Implemented **real-time seat-map updates** and an automatic first-come, first-served **waitlist**.",
      "Secured **12 REST endpoints** with JWT and role-based access control, and wrote unit tests with Jest.",
    ],
    architecture: [
      "**Frontend:** React and TypeScript with Tailwind CSS. The seat map subscribes to Socket.IO events instead of polling, so it updates without page reloads.",
      "**API:** Node.js and Express REST API. JWT authentication plus RBAC enforced at middleware level, so attendee and organiser permission sets never overlap.",
      "**Data:** MongoDB. Seat holds are claimed with atomic `findOneAndUpdate`, and a TTL index auto-releases unconfirmed holds after 5 minutes.",
    ],
    challenges: [
      "**Double-booking under load:** a check-then-write approach lets two requests claim the same seat. Moving the claim into a single atomic `findOneAndUpdate` made the database the arbiter, and a load test of 20+ concurrent requests for one seat produced exactly one success.",
      "**Abandoned holds:** unconfirmed seats could stay locked forever. A TTL index releases them automatically after 5 minutes, which also feeds the waitlist.",
      "**Keeping clients in sync:** polling was wasteful and laggy, so I replaced it with Socket.IO events pushed to every connected seat map.",
    ],
    results: [
      "**Zero double-bookings** in load testing with 20+ concurrent requests for the same seat.",
      "Live seat maps with **no polling and no page reloads**, plus an automatic waitlist.",
      "**12 secured endpoints** where no role can reach another role's routes.",
    ],
    screenshots: [{ src: "public/booking_ticket.png", caption: "QR - Ticket " }],
  },
  {
    slug: "project-four",
    title: "Bolo",
    subtitle: "Real-time speech to text for Hindi, English and Hinglish, with file transcription and a searchable history.",
    description:
      "Full-stack web app that transcribes speech live as you talk, transcribes uploaded audio files and keeps a history of your transcripts.",
    outcome: "Live Hindi, English and mixed-language transcription",
    categories: ["AI/ML", "Web"],
    tags: ["Python", "FastAPI", "WebSockets", "AssemblyAI", "Gemini"],
    when: "2026", // TODO: confirm the date
    github: "https://github.com/ali3825/realtime-speech-to-text",
    live: "https://realtime-speech-to-text-fyii.onrender.com",
    image: "projects/live_transcribe.png",
    overview:
      "Bolo transcribes speech live in the browser, transcribes uploaded audio files and stores a searchable history of transcripts. I built it end to end: the backend, the real-time audio pipeline, the database and the interface.",
    problem:
      "Most speech-to-text tools handle English well but struggle with Indian-language and mixed Hindi-English speech, which is how many people actually talk. I wanted a simple tool that handles that naturally, works in the browser and keeps a history of what you dictated.",
    role: [
      "Built the **FastAPI backend** with REST endpoints (full CRUD), input validation, file-upload limits, async code and worker threads for blocking calls.",
      "Built the **real-time audio pipeline**, streaming microphone audio over WebSockets and relaying it between the browser and AssemblyAI.",
      "Integrated **Google Gemini** for audio-file transcription.",
      "Designed the **frontend in plain HTML, CSS and JavaScript**: responsive, with accessible focus states and reduced-motion support.",
    ],
    architecture: [
      "**Browser:** captures the microphone with the Web Audio API, downsamples to 16 kHz 16-bit PCM and streams it over a WebSocket.",
      "**Server:** a FastAPI service relays audio to the AssemblyAI streaming API, receives partial and final turns, and sends ordered text back to the browser.",
      "**Files:** uploaded audio (MP3, WAV, M4A, WebM, OGG) is transcribed with Google Gemini.",
      "**Data:** SQLAlchemy with SQLite stores saved transcripts, with save, edit and delete from the history drawer.",
      "**Security:** API keys stay on the server in environment variables, and transcript text is inserted with `textContent` rather than raw HTML.",
    ],
    challenges: [
      "**A live integration that returned HTTP 404:** the first version used Gemini's live API. I read the server traceback, listed the models my key could access and found none supported live streaming. I switched live transcription to AssemblyAI, which supports Hindi streaming, and kept Gemini for file uploads.",
      "**A microphone that stayed on after errors:** cleanup only ran on a manual stop. I centralised it so the microphone, audio context and timers are released on stop, on socket close and on error, and made the real error message visible.",
      "**Duplicate and out-of-order text:** the streaming API repeats updates for the same turn. I tag each update with its turn number and store text per turn, so newer versions replace older ones and the transcript reads in order.",
      "**Audio format and sample rate:** browsers capture at 44.1 or 48 kHz but the speech API expects 16 kHz PCM, so I implemented downsampling and PCM conversion in the browser.",
      "**Clean shutdown of a three-party stream:** the server sends a terminate signal upstream, waits briefly for final results, then cancels its tasks, so the last words still reach the user.",
    ],
    results: [
      "A working, **deployed** app with live transcription, file upload, editing, copy and history.",
      "Handles **Hindi, English and mixed speech** in a single-screen layout that adapts to small screens.",
      "Known limits are listed openly: no user accounts or automated tests yet. Next steps are login, per-user history, export to `.txt` and `.docx`, tests and Docker.",
    ],
    screenshots: [
      { src: "public/projects/live_transcribe.png", caption: "Live transcribe page" },
      { src: "public/projects/history.png", caption: "History page" },
    ],
  },
  // {
  //   slug: "project-three",
  //   title: "Agentic UX Validator",
  //   subtitle: "An agentic tool that audits Figma files and live pages for design-system compliance, accessibility and workflow correctness.",
  //   description:
  //     "Combines the Figma API, Playwright and axe-core with a hybrid deterministic + LLM design, cutting per-screen review from 30 minutes to under 5.",
  //   outcome: "Per-screen review cut from 30 min to under 5 min",
  //   categories: ["AI/ML", "Web"],
  //   tags: ["React", "Node.js", "Playwright", "axe-core", "Figma API"],
  //   when: "May 2026 – Sep 2026",
  //   github: "",
  //   live: "",
  //   image: "projects/project-three.png",
  //   overview:
  //     "Built during my internship at o9 Solutions, this validator checks designs and live pages against the design system, WCAG 2.2 AA accessibility rules and workflow correctness. It replaces a manual checklist with an automated pipeline that escalates uncertain findings to a human.",
  //   problem:
  //     "Reviewing each screen against a manual checklist took about 30 minutes and was easy to get inconsistent. The goal was a faster, repeatable review that stays trustworthy, without letting an LLM guess at things that can be checked exactly.",
  //   role: [
  //     "Built the validator end to end with **React and Node/Express**.",
  //     "Unified the **Figma REST API, Playwright and axe-core** into a single pipeline.",
  //     "Designed the **hybrid deterministic + LLM architecture** and the **confidence-scoring and escalation system**.",
  //     "Found and fixed a bug that **silently reported a failed check as a clean pass**.",
  //   ],
  //   architecture: [
  //     "**Design data:** the Figma API pulls real design tokens and node data.",
  //     "**Live page:** Playwright captures computed CSS and drives real page interactions, and axe-core runs a full WCAG 2.2 AA audit on the rendered DOM.",
  //     "**Checks:** exact checks (colour, spacing, radius, font size, contrast, touch target) run as pure lookups with zero model inference. Only subjective judgments invoke an LLM.",
  //     "**Escalation:** low-confidence findings are routed to human review.",
  //   ],
  //   challenges: [
  //     "**Hallucination risk:** keeping everything measurable out of the model reduced cost, latency and false positives.",
  //     "**Silent failures:** a failed check could be reported as a pass. Catching and fixing this made the confidence scoring reliable.",
  //   ],
  //   results: [
  //     "Per-screen review time dropped from **30 minutes to under 5**.",
  //     "Lower cost, latency and false positives from the hybrid design, with uncertain results reviewed by a human.",
  //   ],
  //   screenshots: [],
  // },
  {
    slug: "project-two",
    title: "TravelGo",
    subtitle: "Full-stack property booking platform with listings, reviews, session auth and interactive maps.",
    description:
      "Property listing and review platform with ownership-protected CRUD, validated requests and Mapbox maps, deployed live on Render.",
    outcome: "40+ listings, deployed live on Render",
    categories: ["Web", "Full-Stack"],
    tags: ["Node.js", "Express", "MongoDB", "Mapbox", "Passport.js"],
    when: "2025", // TODO: confirm the date
    github: "https://github.com/ali3825/travelgo",
    live: "https://travelgo-o5w2.onrender.com/", 
    image: "public/projects/travelGo.png",
    overview:
      "TravelGo is a server-rendered property booking platform where users browse 40+ listings, read and write reviews, and see each property on an interactive map. It is built with the MVC pattern and deployed on Render.",
    problem:
      "Listing platforms need to let people add and edit content while making sure only owners can change their own data, and that malformed input never reaches the database. I wanted a clean, well-structured app that handled authentication, ownership and validation properly.",
    role: [
      "Implemented **CRUD for 40+ listings and reviews** with Passport.js session authentication.",
      "Added **ownership-enforced middleware** and **Joi validation** to stop malformed requests before they reach MongoDB.",
      "Integrated **Mapbox geocoding** to show interactive markers on every listing.",
      "Structured the app with **MVC** and deployed it live on **Render**.",
    ],
    architecture: [
      "**Frontend:** server-rendered EJS templates with Mapbox maps on listing pages.",
      "**API:** Express with 6 isolated router and middleware modules, Passport.js sessions, ownership checks and Joi request validation.",
      "**Data:** MongoDB with Mongoose. Geocoded GeoJSON coordinates are stored in a geometry field on each listing.",
    ],
    challenges: [
      "**Avoiding repeated geocoding:** the returned GeoJSON coordinates are saved on each listing, so maps render without extra API calls.",
      "**Keeping the codebase maintainable:** splitting routes and middleware into 6 isolated modules kept controllers small as features grew.",
    ],
    results: [
      "**40+ listings** with reviews, running live on Render.",
      "Invalid requests are rejected by Joi before they touch the database, and **only owners can modify their listings**.",
    ],
    screenshots: [],
  },
  {
    slug: "project-five",
    title: "Smart Traffic Management",
    subtitle: "A smart traffic management project built with JavaScript.", // TODO: replace with a one-line summary
    description: "A smart traffic management project built with JavaScript.", // TODO: describe the problem, solution and impact
    outcome: "Source code on GitHub", // TODO: replace with a real result
    categories: ["Web"],
    tags: ["JavaScript","python" ," Machine Learning"], // TODO: add the full stack
    when: "2026", // TODO: add the date
    github: "https://github.com/ali3825/smart-traffic-managemen",
    // live: "",
    image: "public/projects/traffic.png",
    // overview: "TODO: two or three sentences on what this project does.",
    // problem: "TODO: the problem this project addresses.",
    // role: ["TODO: what you built."],
    // architecture: ["TODO: how it is structured."],
    // challenges: ["TODO: a challenge you solved."],
    // results: ["TODO: the outcome."],
    screenshots: [
       { src: "public/projects/optimised_route.png", caption: "Optimised_route" },
      ],
  },
];

export const skills = [
  { category: "Languages", items: ["JavaScript", "TypeScript", "Java", "Python", "SQL", "HTML/CSS"] },
  {
    category: "Web · Backend",
    items: [
      "React", "Node.js", "Express", "FastAPI", "MongoDB", "MySQL", "SQLite", "SQLAlchemy",
      "REST APIs", "Socket.IO", "WebSockets", "JWT", "RBAC", "Tailwind CSS", "Bootstrap",
    ],
  },
  { category: "DevOps & Tools", items: ["Git & GitHub", "Jest", "Postman", "MongoDB Atlas", "Claude Code", "Figma API", "Playwright"] },
  {
    category: "AI & Quality",
    items: ["Agentic AI", "LLM Integration", "Prompt Engineering", "Google Gemini", "AssemblyAI", "Confidence Scoring", "axe-core", "WCAG 2.2"],
  },
];

export const experience = [
  {
    type: "work",
    title: "AI-UX Engineering Intern",
    org: "o9 Solutions Management India",
    period: "May 2026 – Sep 2026",
    points: [
      "Built an agentic UX validator (React, Node/Express) that audits Figma files and live URLs for design-system compliance, WCAG 2.2 AA accessibility and workflow correctness, cutting per-screen review from 30 minutes to under 5.",
      "Unified the Figma REST API, Playwright and axe-core into one pipeline for design tokens, live computed CSS and full accessibility audits.",
      "Designed a hybrid deterministic + LLM architecture and a confidence-scoring system that escalates low-certainty findings to human review.",
    ],
  },
  {
    type: "education",
    title: "B.E., Computer Science & Engineering",
    org: "SJB Institute of Technology, Bengaluru",
    period: "2022 – 2026",
    points: [
      "CGPA 8.7 / 10.",
      "Relevant coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks.",
    ],
  },
];

export const awards = [
  {
    place: "Top 10 finalist",
    event: "24-hour hackathon (50+ teams)",
    year: "",
    project: "Real-time patient management system",
  },
  { place: "Certified", event: "Front-End Web Developer", year: "", project: "Infosys Springboard" },
  { place: "Certified", event: "DSA in Java", year: "", project: "Apna College" },
  { place: "Certified", event: "SQL & Relational Databases", year: "", project: "IBM Cognitive Class" },
];

export const notes = {
  message: "First write-ups are on the way.",
  topics: [
    "Preventing double-booking with atomic MongoDB operations",
    "Streaming live speech to text over WebSockets",
    "Combining deterministic checks with LLMs to cut hallucinations",
    "Automating WCAG audits with axe-core and Playwright",
  ],
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "notes", label: "Notes" },
  { id: "contact", label: "Contact" },
];