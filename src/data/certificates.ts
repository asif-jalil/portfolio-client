export type Certificate = {
  id: number;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills: string[];
  url: string;
};

export const certificates: Certificate[] = [
  {
    id: 1,
    name: "React (Basic)",
    issuer: "HackerRank",
    date: "Jul 2023",
    credentialId: "5d48de6ac263",
    skills: ["React.js", "JavaScript"],
    url: "https://www.hackerrank.com/certificates/5d48de6ac263",
  },
  {
    id: 2,
    name: "JavaScript (Basic)",
    issuer: "HackerRank",
    date: "Jul 2023",
    credentialId: "bf762160c8f2",
    skills: ["Problem Solving", "JavaScript"],
    url: "https://www.hackerrank.com/certificates/bf762160c8f2",
  },
  {
    id: 3,
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "Jul 2023",
    skills: ["CSS3", "HTML"],
    url: "https://www.freecodecamp.org/certification/asif2/responsive-web-design",
  },
  {
    id: 4,
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "Jul 2023",
    skills: ["Problem Solving", "JavaScript"],
    url: "https://www.freecodecamp.org/certification/asif2/javascript-algorithms-and-data-structures",
  },
];
