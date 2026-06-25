import type { Metadata, Viewport } from "next";
import { Inter, EB_Garamond } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { profile } from "@/data/profile";

// Apfel Grotezk — the reference's display typeface (free font by Collletttivo).
const display = localFont({
  src: "../fonts/ApfelGrotezk-Regular.otf",
  variable: "--font-display-src",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  style: ["italic", "normal"],
  variable: "--font-garamond",
  display: "swap",
});

const SITE = "https://asif.pw";
const TITLE = `${profile.name} — ${profile.heroRole}`;
const DESCRIPTION =
  "Asif Jalil is a full-stack developer in Dhaka, Bangladesh — building high-converting websites, scalable platforms, and custom software for coaches, founders & agencies. Founder of Vormic.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: TITLE,
    template: `%s · ${profile.name}`,
  },
  description: DESCRIPTION,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: SITE }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  keywords: [
    "Asif Jalil",
    "Full-stack developer",
    "Web developer",
    "Frontend developer",
    "Backend developer",
    "React developer",
    "Next.js developer",
    "Node.js developer",
    "TypeScript",
    "NestJS",
    "SaaS developer",
    "Freelance web developer",
    "Dhaka",
    "Bangladesh",
    "Vormic",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0f14" },
  ],
};

// Person structured data (schema.org) for rich results.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE,
  image: `${SITE}${profile.avatarLarge}`,
  jobTitle: profile.heroRole,
  description: DESCRIPTION,
  email: `mailto:${profile.email}`,
  worksFor: { "@type": "Organization", name: profile.company },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: profile.socials.map((s) => s.href),
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "Full-stack development",
    "Web development",
    "SaaS",
  ],
};

// Applies the saved theme before first paint to avoid a flash.
const themeBootstrap = `(function(){try{var t=localStorage.getItem('theme');if(t){document.documentElement.setAttribute('data-theme',t);}if(location.search.indexOf('still')>-1){document.documentElement.setAttribute('data-still','');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="default"
      suppressHydrationWarning
      className={`${inter.variable} ${display.variable} ${garamond.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
