export type Experience = {
  id: number;
  position: string;
  company: string;
  start: string;
  end: string;
  website?: string;
  responsibilities?: string[];
};

export const experience: Experience[] = [
  {
    id: 5,
    position: "Software Engineer",
    company: "Adventure Dhaka Limited",
    start: "Feb 2025",
    end: "Present",
    website: "https://skyticket.com",
    responsibilities: [
      "Maintaining the application",
      "Building features for the application",
    ],
  },
  {
    id: 4,
    position: "Full Stack Developer",
    company: "TechNext Limited",
    start: "Feb 2022",
    end: "Jan 2025",
    website: "https://technext.it/",
    responsibilities: [
      "Worked on a SaaS application focused on email marketing",
      "Maintained and shipped features across the stack",
    ],
  },
  {
    id: 3,
    position: "Frontend Developer",
    company: "TechNext Limited",
    start: "Aug 2021",
    end: "Jan 2022",
    website: "https://technext.it/",
    responsibilities: [
      "Built React-based applications",
      "Created templates for the Bootstrap Theme Market",
      "Created templates for the Themewagon Market",
    ],
  },
  {
    id: 2,
    position: "Frontend Developer",
    company: "VoicePro LLC",
    start: "Nov 2020",
    end: "Aug 2021",
    website: "https://www.businessvoicepro.com/",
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
