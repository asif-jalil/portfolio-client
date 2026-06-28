import { isJobMode } from "@/lib/mode";

export type Section = { id: string; label: string };

// Founder mode: full client-facing journey (matches the page order).
const founderSections: Section[] = [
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
];

// Job mode: no services/process/testimonials; experience-first ordering.
const jobSections: Section[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "tech", label: "Tech" },
  { id: "work", label: "Work" },
  { id: "opensource", label: "Open Source" },
  { id: "contact", label: "Contact" },
];

export const sections: Section[] = isJobMode ? jobSections : founderSections;

export type SectionId = string;
