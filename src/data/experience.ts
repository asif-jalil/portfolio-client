export type Experience = {
  id: number;
  position: string;
  company: string;
  location?: string;
  start: string;
  end: string;
  website?: string;
  responsibilities?: string[];
  hideOnJob?: boolean; // omitted from the Experience list in job mode
};

export const experience: Experience[] = [
  {
    id: 10,
    position: "Software Engineer",
    company: "Pipcy",
    location: "Dhaka",
    start: "Feb 2026",
    end: "Present",
    website: "https://pipcy.com/",
    responsibilities: [
      "Maintaining the marketing website, blog, and CMS for a prop trading platform where traders take simulated MetaTrader 5 evaluation challenges",
      "Building and shipping features with Next.js and Node.js",
    ],
  },
  {
    id: 9,
    position: "Founder",
    company: "MailerHunt",
    location: "Dhaka",
    start: "Jan 2026",
    end: "Present",
    website: "https://mailerhunt.com",
    responsibilities: [
      "Built and run MailerHunt, a free email tracker for Gmail that shows when emails are opened and links are clicked",
      "The first product I made for myself",
    ],
  },
  {
    id: 8,
    position: "Co-Founder",
    company: "Vormic",
    location: "Dhaka",
    start: "Nov 2025",
    end: "Present",
    hideOnJob: true,
    responsibilities: [
      "Running an independent studio building websites, platforms, and custom software for founders and agencies",
      "Working with clients end-to-end, from strategy and planning through build, launch, and support",
    ],
  },
  {
    id: 7,
    position: "Software Engineer",
    company: "JoulesLabs",
    location: "Dhaka",
    start: "Jan 2025",
    end: "Jan 2026",
    website: "https://jouleslabs.com/",
    responsibilities: [
      "Project: iVendorz",
      "Leading the development of an e-commerce-like platform overseeing backend architecture, API design, and integration to ensure scalability, performance, and seamless vendor management",
    ],
  },
  {
    id: 4,
    position: "Full Stack Developer",
    company: "Technext Limited",
    start: "Aug 2021",
    end: "Feb 2025",
    website: "https://technext.it/",
    responsibilities: [
      "Worked on a SaaS application focused on email marketing",
      "Maintained and shipped features across the stack",
    ],
  },
  {
    id: 2,
    position: "Frontend Developer",
    company: "Global Softel",
    start: "Nov 2020",
    end: "Dec 2021",
    website: "https://globalsoftel.com/",
    responsibilities: [
      "Built HTML templates for websites and web applications",
      "PSD-to-HTML conversion for PDF generation",
      "Designed the company web dashboard",
      "Provided design ideas for the website and web app",
    ],
  },
  {
    id: 1,
    position: "Web Design Trainer",
    company: "ABC IT Park",
    start: "Sep 2020",
    end: "Aug 2021",
    website: "https://abcitpark.com/",
  },
];
