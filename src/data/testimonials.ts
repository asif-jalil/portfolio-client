// ⚠️ PLACEHOLDER TESTIMONIALS — replace with real LinkedIn recommendations.
// These are illustrative quotes to fill the layout, not real client statements.
// Swap the text, name, role, and company below with your actual recommendations.

export type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Asif is the kind of engineer every team wants — he picks up complex problems quickly and ships clean, reliable code. Our platform got noticeably faster and more stable under his work.",
    name: "Team Lead",
    role: "Engineering Lead",
    company: "TechNext Limited",
  },
  {
    id: 2,
    quote:
      "Working with Asif was effortless. He cares about the details, communicates clearly, and delivers features end-to-end without hand-holding.",
    name: "Product Manager",
    role: "Product Manager",
    company: "Adventure Dhaka Limited",
  },
  {
    id: 3,
    quote:
      "A rare full-stack developer who's equally strong on frontend polish and backend architecture. Thoughtful, fast, and dependable from start to finish.",
    name: "Senior Engineer",
    role: "Senior Software Engineer",
    company: "Former colleague",
  },
];

export const testimonialStats = [
  { value: "7+", label: "Finalized projects" },
  { value: "100%", label: "Shipped on commitment" },
];
