export type Education = {
  id: number;
  degree: string;
  subject: string;
  institute: string;
  start: string;
  end: string;
  website?: string;
};

export const education: Education[] = [
  {
    id: 1,
    degree: "MSc",
    subject: "Physics",
    institute: "Jessore University of Science & Technology",
    start: "2020",
    end: "2021",
    website: "https://just.edu.bd/",
  },
  {
    id: 2,
    degree: "BSc",
    subject: "Physics",
    institute: "Jessore University of Science & Technology",
    start: "2015",
    end: "2019",
    website: "https://just.edu.bd/",
  },
];
