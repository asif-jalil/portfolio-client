export type ProjectCategory =
  | "web-app"
  | "js-app"
  | "extension"
  | "html-template";

export type Project = {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  live?: string;
  github?: string;
  image: string;
  featured: boolean;
  category: ProjectCategory;
};

export const projects: Project[] = [
  {
    id: 1,
    name: "Mailbluster",
    description:
      "Email-marketing SaaS where I worked across developer APIs, application security, and core feature implementation.",
    technologies: ["JavaScript", "React", "Next.js", "Node.js", "Express", "NestJS", "MySQL"],
    live: "https://app.mailbluster.com",
    image: "/images/work/21.png",
    featured: true,
    category: "web-app",
  },
  {
    id: 2,
    name: "Scroll Carousel",
    description:
      "A lightweight content slider that responds to window scroll events. Contributed to development and maintenance.",
    technologies: ["JavaScript"],
    live: "https://asif-jalil.github.io/scroll-carousel-website",
    github: "https://github.com/asif-jalil/scroll-carousel",
    image: "/images/work/22.png",
    featured: true,
    category: "js-app",
  },
  {
    id: 3,
    name: "Placeholder Maker",
    description:
      "A tool for generating temporary image placeholders used in marketplace submissions.",
    technologies: ["React", "Next.js"],
    live: "https://placeholder.asif.pw/",
    github: "https://github.com/asif-jalil/placeholder-image-maker",
    image: "/images/work/23.png",
    featured: true,
    category: "web-app",
  },
  {
    id: 4,
    name: "YouTube Thumbnail Downloader",
    description:
      "Chrome extension that lets users download YouTube video thumbnails from various pages.",
    technologies: ["Chrome Extension", "React"],
    live: "https://chromewebstore.google.com/detail/youtube-thumbnail-downloa/aheaidffiphllmnieooeldgcpookehlk",
    github: "https://github.com/asif-jalil/yt-thumbnail-downloader-extension",
    image: "/images/work/24.png",
    featured: true,
    category: "extension",
  },
  {
    id: 5,
    name: "Weather App",
    description:
      "Weather app powered by a free public API. Saves history to localStorage.",
    technologies: ["JavaScript", "REST API", "HTML", "CSS"],
    github: "https://github.com/asif-jalil/weather-app",
    live: "https://asif-jalil.github.io/weather-app/",
    image: "/images/work/7.jpg",
    featured: false,
    category: "js-app",
  },
  {
    id: 6,
    name: "Sticky Note",
    description:
      "TODO app with full CRUD using localStorage. Uses moment.js for creation timestamps.",
    technologies: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/asif-jalil/sticky-note",
    live: "https://asif-jalil.github.io/sticky-note/",
    image: "/images/work/8.jpg",
    featured: false,
    category: "js-app",
  },
  {
    id: 7,
    name: "Digital Clock",
    description: "Simple digital clock built with vanilla JavaScript and CSS.",
    technologies: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/asif-jalil/vanila-js-digital-clock",
    live: "https://asif-jalil.github.io/vanila-js-digital-clock/",
    image: "/images/work/9.jpg",
    featured: false,
    category: "js-app",
  },
];

export const categoryLabels: Record<ProjectCategory | "all", string> = {
  all: "All",
  "web-app": "Web App",
  "js-app": "JS App",
  extension: "Extension",
  "html-template": "Template",
};
