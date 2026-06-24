// Real recommendations (from LinkedIn). Add more as they come in.

export type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  relationship?: string; // e.g. "Client", "Colleague"
  date?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Asif stands out as an exemplary software developer, one of the finest I've had the pleasure of collaborating with. His profound expertise and relentless motivation set him apart. Furthermore, his wonderful teamwork skills make him a delightful colleague to partner with. Without hesitation, I endorse Asif for any software development endeavor.",
    name: "Tamir Goldman",
    role: "Founder",
    company: "Better Deal",
    relationship: "Client",
    date: "Jul 2023",
  },
  {
    id: 2,
    quote:
      "I had the pleasure of working with Asif at MailBluster Inc and can attest to his technical expertise and problem-solving abilities. He expertly filled the role of full-stack developer and developed numerous successful features and updates at MailBluster. He is able to quickly learn and adapt to new technologies, making him a valuable asset in a rapidly evolving field. I highly recommend Asif and am confident he will positively impact any organization.",
    name: "Anindya Pandit",
    role: "Lead Software Engineer",
    company: "MailBluster",
    relationship: "Managed Asif directly",
    date: "Jul 2023",
  },
  {
    id: 3,
    quote:
      "Asif Jalil is an awesome developer and a great team player. He integrated well with the rest of our team and brought a lot of experience to the project. Asif Jalil is responsible and can work independently. He thinks ahead, is well organized and is able to bring his own ideas as well. Asif Jalil is patient, friendly and joyful. We are looking forward to working with him on the next project.",
    name: "Yerramsetti Chalapathi Rao",
    role: "CEO",
    company: "Zonup Technologies",
    relationship: "★★★★★",
    date: "Feb 2024",
  },
];

export const testimonialStats = [
  { value: "7+", label: "Finalized projects" },
  { value: "100%", label: "Shipped on commitment" },
];
