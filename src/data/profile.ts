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
  // Shown in the hero card when the site is in "job" mode (see lib/mode).
  heroSubJob:
    "Full-stack developer with 5+ years building SaaS platforms, dashboards & web apps. Open to new opportunities.",
  statement: "I build websites & platforms that convert and scale",
  // Big intro statement, with highlighted phrases (mirrors the reference rhythm).
  intro: {
    lead: "I build",
    highlightA: "websites",
    amp: "& platforms",
    tail: "that convert and scale",
  },
  // Job-mode hero statement (see lib/mode), confident product + outcome framing.
  introJob: {
    lead: "I build",
    highlightA: "web apps",
    amp: "& platforms",
    tail: "that people love",
  },
  available: true,
  availabilityText: "Available for work",
  location: "Dhaka, Bangladesh",
  timezone: "Asia/Dhaka",
  email: "hello@asif.pw",
  phone: "+8801719836117",
  dob: "07 October 1996",
  // Free 30-min consultation booking link (Google Calendar).
  consultUrl: "https://calendar.app.google/hiMDK5B7jWMPBsCg7",
  bio: "I help coaches, founders & agencies build high-converting websites, scalable platforms, and custom software that supports long-term growth. Founder of Vormic.",

  // ----- About section: personal (who I am) -----
  about:
    "5+ years building SaaS platforms, dashboards & websites for founders and small teams, now as founder of Vormic.",
  // Job-mode About (see lib/mode): a hook line, an informative summary, and a
  // few job-relevant highlights aimed at employers.
  aboutJobHook:
    "I like taking a rough idea and turning it into something people actually want to use.",
  aboutJob:
    "I've spent the last 5+ years building web apps, dashboards, and SaaS products, mostly with React, Next.js, Node.js, and TypeScript. What I enjoy most is owning a feature the whole way through, from the messy database design to the last bit of UI polish, and leaving behind code that still makes sense months later. Right now I'm looking for a team where I can keep learning and do work I'm proud of.",
  aboutJobPoints: [
    "I've worked across SaaS, dashboards, marketplaces, and a browser extension.",
    "I care about code that still makes sense a year later, not just code that runs today.",
    "I'm easy to work with, and I like reviewing code, pairing, and unblocking teammates.",
  ],
  // What I've done for coaches, founders & agencies, plain and specific.
  aboutPitch:
    "I've built course and booking platforms for coaches, shipped MVPs and SaaS products for founders, and set up dashboards and automations that save agencies hours of manual work.",
  // Punchy, client-focused one-liners shown as highlighted hooks in the About section.
  aboutHooks: [
    "I think like a partner, not just a developer.",
    "I plan like a strategist, and build like your business depends on it.",
    "I turn rough ideas into products people actually use.",
  ],
  // Quick facts shown as a small grid under the About bio.
  aboutFacts: [
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Experience", value: "5+ years" },
    { label: "Focus", value: "Full-stack web apps" },
    { label: "Currently", value: "Founder, Vormic" },
  ],

  // ----- Services section: client-focused pitch (the leverage point) -----
  servicesLead:
    "Your website should bring leads. Your platform should scale. Your software should save you time. If it doesn't, you're leaving money on the table.",
  // The problem, framed, empathy line + the patterns I see every day.
  painLead:
    "You've built something real a coaching program, a digital product, an agency service. But your tech? It's holding you back.",
  painPoints: [
    "Coaches stuck with tools that don't scale",
    "Founders using sites that don't convert",
    "Agencies wasting hours switching between platforms",
    "SaaS ideas sitting idle because dev is too hard to find",
  ],
  servicesNote:
    "I don't just code what you say. I think like a partner, plan like a strategist, and build like your business depends on it.",
  cvUrl:
    "https://drive.google.com/file/d/1DPup96T-hdifTV8JTBSNTp0uBOgdNa-f/view?usp=sharing",
  avatar: "/images/asif.webp",
  avatarLarge: "/images/asif-lg.webp",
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
