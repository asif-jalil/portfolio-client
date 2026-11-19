export type ProjectLink = { label: string; href: string };

export type Project = {
  id: number;
  name: string;
  company: string; // client / employer the work was for
  role: string; // my role on the project
  year: string; // when
  tag: string; // domain label, e.g. "Email SaaS"
  description: string; // what it is + what I did
  technologies: string[];
  links: ProjectLink[]; // first entry is the primary action
  image: string;
  featured: boolean;
};

// Client case studies (open-source work lives in the Open Source section).
export const projects: Project[] = [
  {
    id: 5,
    name: "MailerHunt",
    company: "MailerHunt",
    role: "Founder",
    year: "2026",
    tag: "Email SaaS",
    description:
      "A free email tracker for Gmail, shipped as a Chrome extension. It shows when recipients open emails and click links, with real-time notifications, full tracking history, contacts, and templates. The first product I built for myself, from idea to launch.",
    technologies: ["Chrome Extension", "Next.js"],
    links: [{ label: "Live preview", href: "https://mailerhunt.com" }],
    image: "/images/cases/mailerhunt.webp",
    featured: true,
  },
  {
    id: 1,
    name: "MailBluster",
    company: "TechNext",
    role: "Full-Stack Developer",
    year: "2021–2025",
    tag: "Email SaaS",
    description:
      "A bulk email-marketing platform serving tens of thousands of businesses. I worked across developer APIs, application security, and core feature delivery, shipping and maintaining features end to end.",
    technologies: [
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "MySQL",
    ],
    links: [{ label: "Live preview", href: "https://mailbluster.com" }],
    image: "/images/work/21.png",
    featured: true,
  },
  {
    id: 2,
    name: "iVendorz",
    company: "JoulesLabs",
    role: "Software Engineer",
    year: "2025",
    tag: "B2B Marketplace",
    description:
      "A B2B marketplace connecting industrial buyers and suppliers through RFQs and quotations. I led the backend architecture, API design, and integrations, building for scalability, performance, and seamless vendor management.",
    technologies: ["TypeScript", "Node.js", "NestJS", "React", "Next.js"],
    links: [{ label: "Live preview", href: "https://ivendorz.com" }],
    image: "/images/cases/ivendorz.webp",
    featured: true,
  },
  {
    id: 3,
    name: "Better Deal AI",
    company: "Better Deal AI",
    role: "Full-Stack Developer",
    year: "2023",
    tag: "PropTech",
    description:
      "A real-estate investment platform that finds profitable properties, analyzes deals instantly, and sends competitive offers automatically. I built the marketing site and the web app powering it.",
    technologies: ["React", "Next.js", "Node.js"],
    links: [{ label: "Visit website", href: "https://betterdeal.ai" }],
    image: "/images/cases/betterdeal.webp",
    featured: true,
  },
  {
    id: 4,
    name: "Better Deal AI Extension",
    company: "Better Deal AI",
    role: "Full-Stack Developer",
    year: "2023",
    tag: "Chrome Extension",
    description:
      "A Chrome extension that supercharges Zillow and Redfin, surfacing instant deal analysis (price, cash flow, ROI and comps) right on listing pages, so investors can evaluate a property without ever leaving the browser.",
    technologies: ["Chrome Extension", "TypeScript", "React"],
    links: [
      {
        label: "Chrome extension",
        href: "https://chromewebstore.google.com/detail/betterdealai-superchargin/oakahnnikonhaoablelhelloiibpejga",
      },
    ],
    image: "/images/cases/betterdeal-extension.webp",
    featured: true,
  },
];
