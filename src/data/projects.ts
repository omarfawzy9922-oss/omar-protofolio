export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  url: string;
  domain: string;
  description: string;
  tech: string[];
  year: string;
  /** generative cover motif 0-3 */
  motif: number;
  /** pinned panel layout 0-2 */
  layout: number;
}

export const PROJECTS: Project[] = [
  {
    slug: "nana-lenses",
    index: "01",
    title: "Nana Lenses",
    category: "E-Commerce",
    url: "https://nana-lenses.com",
    domain: "nana-lenses.com",
    description:
      "An e-commerce platform specialized in contact lenses and related products — built around a clean catalog, smooth product browsing and a checkout flow designed to convert.",
    tech: ["React", "Node.js", "Tailwind CSS", "REST API"],
    year: "2025",
    motif: 0,
    layout: 0,
  },
  {
    slug: "ecotech",
    index: "02",
    title: "Ecotech",
    category: "E-Commerce",
    url: "https://ecotechegy.com",
    domain: "ecotechegy.com",
    description:
      "An online electronics store for devices and technology products, with structured categories, product filtering and a fast, mobile-first shopping experience.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    year: "2025",
    motif: 1,
    layout: 1,
  },
  {
    slug: "ecotechegy-online",
    index: "03",
    title: "Ecotechegy Online",
    category: "E-Commerce / Online Services",
    url: "https://ecotechegy.online",
    domain: "ecotechegy.online",
    description:
      "An online platform for displaying and selling products and services — combining a storefront with a service-oriented presentation layer.",
    tech: ["React", "Node.js", "Express"],
    year: "2025",
    motif: 2,
    layout: 2,
  },
  {
    slug: "number-5-company",
    index: "04",
    title: "Number 5 Company",
    category: "Booking / Services",
    url: "https://number5company.nl",
    domain: "number5company.nl",
    description:
      "A modern massage service booking website with a simple and intuitive experience — clear service overview, frictionless booking flow and a calm, premium visual language.",
    tech: ["React", "REST API", "Tailwind CSS"],
    year: "2025",
    motif: 3,
    layout: 0,
  },
  {
    slug: "limegreen-dog",
    index: "05",
    title: "Limegreen Dog",
    category: "E-Commerce",
    url: "https://limegreen-dog-457145.hostingersite.com",
    domain: "limegreen-dog-457145",
    description:
      "An online store for displaying and selling products — a lightweight storefront focused on clarity, speed and a bold brand presence.",
    tech: ["HTML", "CSS", "JavaScript"],
    year: "2024",
    motif: 1,
    layout: 1,
  },
  {
    slug: "dark-shield",
    index: "06",
    title: "Dark Shield",
    category: "Security / Corporate",
    url: "https://darkshield.org",
    domain: "darkshield.org",
    description:
      "A professional website for a security and protection company — authoritative typography, structured service sections and a corporate-dark identity.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    year: "2024",
    motif: 2,
    layout: 2,
  },
  {
    slug: "weblinx",
    index: "07",
    title: "Weblinx",
    category: "Agency / Web Development",
    url: "https://weblinx.tech",
    domain: "weblinx.tech",
    description:
      "Weblinx official website showcasing web development services and projects — the studio's digital home, built with the same motion-driven craft you are experiencing right now.",
    tech: ["React", "GSAP", "Tailwind CSS", "Node.js"],
    year: "2025",
    motif: 0,
    layout: 0,
  },
  {
    slug: "nervacompany",
    index: "08",
    title: "Nervacompany",
    category: "Business / Platform",
    url: "https://nervacompany.nl",
    domain: "nervacompany.nl",
    description:
      "A modern Dutch platform presenting a company's services and identity with a clean, conversion-focused structure.",
    tech: ["React", "Tailwind CSS"],
    year: "2024",
    motif: 3,
    layout: 1,
  },
  {
    slug: "darkgoldenrod-eland",
    index: "09",
    title: "Dark Goldenrod Eland",
    category: "E-Commerce",
    url: "https://darkgoldenrod-eland-172676.hostingersite.com",
    domain: "darkgoldenrod-eland",
    description:
      "A sleek online storefront showcasing and selling products with a minimal, product-first layout.",
    tech: ["HTML", "CSS", "JavaScript"],
    year: "2024",
    motif: 2,
    layout: 2,
  },
  {
    slug: "jesslen",
    index: "10",
    title: "Jesslen",
    category: "E-Commerce",
    url: "https://jesslen-v2.vercel.app",
    domain: "jesslen-v2.vercel.app",
    description:
      "A crafted e-commerce experience with a bold, modern identity — animated product presentation and a distinctive visual voice.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    year: "2025",
    motif: 1,
    layout: 0,
  },
  {
    slug: "my-project",
    index: "11",
    title: "My Project",
    category: "Full-Stack / Experiment",
    url: "https://my-project-three-vert-22.vercel.app",
    domain: "my-project-v2.vercel.app",
    description:
      "An experimental full-stack build exploring modern web workflows — architecture, deployment and iteration in the open.",
    tech: ["React", "Node.js", "Vercel"],
    year: "2025",
    motif: 0,
    layout: 1,
  },
];
