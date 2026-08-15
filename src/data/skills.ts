export interface Skill {
  name: string;
  category: "Front-End" | "Back-End" | "Tools";
  blurb: string;
}

export const SKILLS: Skill[] = [
  // Front-End
  { name: "React", category: "Front-End", blurb: "Component-driven interfaces with hooks, state architecture and render performance in mind." },
  { name: "JavaScript", category: "Front-End", blurb: "Modern ES6+ — closures, async patterns and the deeper parts of the language." },
  { name: "HTML", category: "Front-End", blurb: "Semantic, accessible, search-friendly document structure." },
  { name: "CSS", category: "Front-End", blurb: "Layout systems, responsive design and animation as a first-class craft." },
  { name: "Tailwind CSS", category: "Front-End", blurb: "Utility-first systems for rapid, consistent, scalable styling." },
  { name: "GSAP", category: "Front-End", blurb: "Timelines, ScrollTrigger and cinematic motion — the engine behind this page." },
  { name: "Framer Motion", category: "Front-End", blurb: "Spring-based React motion and gesture-driven interfaces." },
  // Back-End
  { name: "Node.js", category: "Back-End", blurb: "Server-side JavaScript — APIs, tooling and runtime performance." },
  { name: "Express", category: "Back-End", blurb: "Structured REST services with middleware, validation and security layers." },
  { name: "REST APIs", category: "Back-End", blurb: "Design, versioning, documentation and consumption of clean APIs." },
  { name: "Authentication", category: "Back-End", blurb: "JWT, secure sessions, password hashing and protected routes." },
  { name: "Database Integration", category: "Back-End", blurb: "MongoDB data modeling and persistence wired into production apps." },
  // Tools
  { name: "Git", category: "Tools", blurb: "Version control discipline — branching, history and clean commits." },
  { name: "GitHub", category: "Tools", blurb: "Collaboration, code review and deployment workflows." },
  { name: "Vite", category: "Tools", blurb: "Lightning-fast builds, HMR and optimized production bundling." },
  { name: "VS Code", category: "Tools", blurb: "A tuned editor environment for velocity and precision." },
];

export const MARQUEE_TECH = [
  "REACT",
  "JAVASCRIPT",
  "NODE.JS",
  "GSAP",
  "TAILWIND CSS",
  "EXPRESS",
  "MONGODB",
  "GIT",
  "REST APIS",
  "THREE.JS",
  "VITE",
  "FRAMER MOTION",
];
