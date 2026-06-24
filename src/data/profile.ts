export const profile = {
  name: "Asif Jalil",
  firstName: "Asif",
  role: "Full Stack Developer",
  // Hero headline rendered as stacked display lines; `accent` words use serif italic.
  headline: [
    { text: "Hey, I'm", accent: false },
    { text: "Asif", accent: true },
  ],
  heroRole: "Full-Stack Developer",
  company: "Vormic",
  duty: "Full-Stack Developer · Founder of Vormic",
  tagline: "Websites that convert · Platforms that scale · Software that saves time",
  // Cycled in the greeting: "Hey, I'm <word>"
  greetingWords: ["Asif", "your dev partner", "a builder"],
  heroSub:
    "I help coaches, founders & agencies build high-converting websites, scalable platforms & custom software that grows with them.",
  statement: "I build websites & platforms that convert and scale",
  // Big intro statement, with highlighted phrases (mirrors the reference rhythm).
  intro: {
    lead: "I build",
    highlightA: "websites",
    amp: "& platforms",
    tail: "that convert and scale",
  },
  available: true,
  availabilityText: "Available for work",
  location: "Khulna, Bangladesh",
  timezone: "Asia/Dhaka",
  email: "hello@asif.pw",
  phone: "+8801719836117",
  dob: "07 October 1996",
  // Free 30-min consultation booking link (Google Calendar).
  consultUrl: "https://calendar.app.google/hiMDK5B7jWMPBsCg7",
  bio: "I help coaches, founders & agencies build high-converting websites, scalable platforms, and custom software that supports long-term growth. Founder of Vormic.",
  about:
    "You've built something real — a coaching program, a digital product, an agency service. But your tech is holding you back: tools that don't scale, sites that don't convert, ideas stuck because dev is hard to find. I build the websites, platforms, and software that fix that — and I don't just code what you say. I think like a partner, plan like a strategist, and build like your business depends on it.",
  cvUrl:
    "https://drive.google.com/file/d/1DPup96T-hdifTV8JTBSNTp0uBOgdNa-f/view?usp=sharing",
  avatar: "/images/asif.jpg",
  avatarLarge: "/images/asif-lg.jpg",
  sinceYear: 2020,
  stats: [
    { value: "5+", label: "Years of experience" },
    { value: "7+", label: "Projects shipped" },
    { value: "4", label: "Companies" },
  ],
  // Teams & companies whose products I've helped build (shown as a marquee).
  companies: [
    { name: "Adventure Dhaka Limited", note: "Travel · SkyTicket" },
    { name: "TechNext Limited", note: "SaaS · MailBluster" },
    { name: "VoicePro LLC", note: "Web · Dashboards" },
    { name: "ABC IT Park", note: "Training" },
  ],
  socials: [
    { name: "GitHub", href: "https://github.com/asif-jalil", icon: "github" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/asifjalil0/", icon: "linkedin" },
    { name: "Medium", href: "https://asifjalil.medium.com/", icon: "medium" },
    { name: "Facebook", href: "https://www.facebook.com/asif.jalil55/", icon: "facebook" },
  ],
  languages: [
    { name: "Bangla", level: "Native" },
    { name: "English", level: "Professional" },
  ],
  // Famous, correctly-attributed engineering aphorism shown in the contact band.
  quote: {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
} as const;

export type Profile = typeof profile;
