export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "testimonials", label: "Testimonials" },
  { id: "process", label: "Process" },
  { id: "experience", label: "Experience" },
  { id: "opensource", label: "Open Source" },
  { id: "tech", label: "Tech" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
