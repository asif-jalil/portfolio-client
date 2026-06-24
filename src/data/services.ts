export type Service = {
  id: number;
  index: string;
  title: string;
  outcome: string; // the client-facing value, shown as a sub-line
  tags: string[]; // concrete deliverables
  description: string;
};

export const services: Service[] = [
  {
    id: 1,
    index: "01",
    title: "Web App Development",
    outcome: "Turn your idea into a working product",
    tags: ["Dashboards & SaaS", "Full-stack builds", "Scalable architecture"],
    description:
      "I build complete web applications end to end — from interface to database — that are fast, reliable, and ready to grow with your business. You get a polished product, not just code.",
  },
  {
    id: 2,
    index: "02",
    title: "APIs & Backend Systems",
    outcome: "Power your product with solid foundations",
    tags: ["REST APIs", "Integrations", "Database design"],
    description:
      "Secure, well-documented APIs and backend services that handle your data and business logic dependably — and connect cleanly to the tools and platforms you already use.",
  },
  {
    id: 3,
    index: "03",
    title: "Websites & Landing Pages",
    outcome: "Make a strong first impression",
    tags: ["Marketing sites", "Landing pages", "Pixel-perfect UI"],
    description:
      "High-converting, lightning-fast websites that look sharp on every device. From concept to launch, built to represent your brand and turn visitors into customers.",
  },
  {
    id: 4,
    index: "04",
    title: "Maintenance & Optimization",
    outcome: "Keep what you have running at its best",
    tags: ["Performance audits", "Bug fixing", "Ongoing support"],
    description:
      "Already have an app or site? I speed it up, fix what's broken, and keep it healthy — so it stays fast, secure, and easy to maintain as you scale.",
  },
];
