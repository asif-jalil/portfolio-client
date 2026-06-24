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
  duty: "Full-Stack Developer & UI Engineer",
  tagline: "Full-Stack Developer & UI Engineer",
  // Cycled in the greeting: "Hey, I'm <word>"
  greetingWords: ["Asif", "a Developer", "an Engineer"],
  heroSub:
    "I help teams ship fast, reliable web products — clean code and thoughtful UX — based in Khulna, Bangladesh.",
  statement: "I build web apps & APIs that people actually rely on",
  // Big intro statement, with highlighted phrases (mirrors the reference rhythm).
  intro: {
    lead: "I build",
    highlightA: "web apps",
    amp: "& APIs",
    tail: "that people rely on",
  },
  available: true,
  availabilityText: "Available for work",
  location: "Khulna, Bangladesh",
  timezone: "Asia/Dhaka",
  email: "hello@asif.pw",
  phone: "+8801719836117",
  dob: "07 October 1996",
  bio: "Full stack developer focused on JavaScript, TypeScript, React and Node. I enjoy crafting clean interfaces, designing thoughtful APIs, and shipping products that feel fast.",
  about:
    "I combine frontend craft, backend architecture, and a product mindset to help teams move faster without cutting corners. Every project gets the same treatment — code that's clean and maintainable, interfaces that feel effortless, and performance that holds up in the real world.",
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
