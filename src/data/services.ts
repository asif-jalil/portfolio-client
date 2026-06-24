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
    title: "High-Converting Websites",
    outcome: "Turn visitors into clients",
    tags: ["Landing pages", "Conversion-focused UI", "Branding"],
    description:
      "Fast, polished websites for coaches and founders selling programs or services — designed to load instantly, look the part, and turn visitors into booked calls and paying clients.",
  },
  {
    id: 2,
    index: "02",
    title: "Scalable Platforms",
    outcome: "Launch and grow without limits",
    tags: ["SaaS builds", "Dashboards", "Architecture"],
    description:
      "Robust client platforms and SaaS products for founders launching or growing a startup — built on a solid backend architecture that stays fast and reliable as your user base grows.",
  },
  {
    id: 3,
    index: "03",
    title: "Custom Dashboards & Tools",
    outcome: "Save hours every week",
    tags: ["Internal tools", "Automations", "Integrations"],
    description:
      "Custom dashboards and internal tools for busy agencies — replacing the patchwork of platforms you switch between with one tool that fits how your team actually works.",
  },
  {
    id: 4,
    index: "04",
    title: "MVP & SaaS Builds",
    outcome: "Validate, pitch, and ship fast",
    tags: ["MVPs", "Lightweight SaaS", "Rapid prototyping"],
    description:
      "MVP builds to help founders validate and pitch a SaaS idea, plus lightweight SaaS tools tailored to solopreneurs and small teams — shipped quickly so you can test, learn, and grow.",
  },
];
