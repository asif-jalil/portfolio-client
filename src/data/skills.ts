export type Skill = {
  id: number;
  name: string;
  icon: string;
  category: "language" | "framework" | "runtime" | "database" | "tool";
  blurb: string;
  featured?: boolean; // rendered as a large dark card in the bento grid
};

export const skills: Skill[] = [
  { id: 3, name: "React", icon: "/images/skill/reactjs.svg", category: "framework", blurb: "Component-driven UI library", featured: true },
  { id: 2, name: "TypeScript", icon: "/images/skill/typescript.svg", category: "language", blurb: "Typed JavaScript at scale" },
  { id: 1, name: "JavaScript", icon: "/images/skill/js.svg", category: "language", blurb: "The language of the web" },
  { id: 4, name: "Next.js", icon: "/images/skill/nextjs.svg", category: "framework", blurb: "Full-stack React framework" },
  { id: 10, name: "Webpack", icon: "/images/skill/webpack.svg", category: "tool", blurb: "Module bundler" },
  { id: 7, name: "NestJS", icon: "/images/skill/nestjs.svg", category: "framework", blurb: "Structured Node backend" },
  { id: 6, name: "Express.js", icon: "/images/skill/expressjs.svg", category: "framework", blurb: "Minimal web API framework" },
  { id: 5, name: "Node.js", icon: "/images/skill/nodejs.svg", category: "runtime", blurb: "Server-side JavaScript runtime", featured: true },
  { id: 11, name: "AdonisJS", icon: "/images/skill/adonisjs.svg", category: "framework", blurb: "Fully-featured Node.js MVC framework" },
  { id: 8, name: "MySQL", icon: "/images/skill/mysql.svg", category: "database", blurb: "Relational database" },
  { id: 13, name: "AWS", icon: "/images/skill/aws.svg", category: "tool", blurb: "Cloud infrastructure & hosting", featured: true },
  { id: 12, name: "PostgreSQL", icon: "/images/skill/postgresql.svg", category: "database", blurb: "Advanced open-source SQL database" },
  { id: 9, name: "Git", icon: "/images/skill/git-icon.svg", category: "tool", blurb: "Version control" },
  { id: 14, name: "Docker", icon: "/images/skill/docker.svg", category: "tool", blurb: "Containerized deployments" },
  { id: 15, name: "Redis", icon: "/images/skill/redis.svg", category: "database", blurb: "In-memory data store" },
];
