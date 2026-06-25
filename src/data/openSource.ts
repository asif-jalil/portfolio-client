export type OpenSourceProject = {
  name: string;
  description: string;
  language: string;
  stars: number;
  downloads?: string; // formatted npm total, e.g. "22k+"
  badge?: string; // e.g. "Contribution"
  href: string; // primary external destination (npm / PR / live / store)
  linkLabel: string; // label for that destination
  repo: string;
  image: string; // screenshot shown in the hover preview
};

// One-line aggregate, shown muted under the intro.
export const openSourceSummary =
  "144 GitHub stars · 36k+ npm downloads · across 29 repositories";

export const openSource: OpenSourceProject[] = [
  {
    name: "scroll-carousel",
    description:
      "A dependency-free JavaScript carousel that animates as the user scrolls the page — published on npm and used in production worldwide.",
    language: "JavaScript",
    stars: 79,
    downloads: "22k+",
    href: "https://www.npmjs.com/package/scroll-carousel",
    linkLabel: "npm",
    repo: "https://github.com/asif-jalil/scroll-carousel",
    image: "/images/oss/scroll-carousel.webp",
  },
  {
    name: "@nestjs/throttler",
    description:
      "Contributed a configurable block-duration option to NestJS's official rate-limiting module — reviewed and merged into the core package (PR #1668).",
    language: "TypeScript",
    stars: 696,
    badge: "Contribution",
    href: "https://github.com/nestjs/throttler/pull/1668",
    linkLabel: "View PR",
    repo: "https://github.com/nestjs/throttler",
    image: "/images/oss/nestjs-throttler.webp",
  },
  {
    name: "scroll-carousel-react",
    description:
      "The React build of scroll-carousel, fully typed in TypeScript with drop-in components.",
    language: "TypeScript",
    stars: 46,
    downloads: "14k+",
    href: "https://www.npmjs.com/package/scroll-carousel-react",
    linkLabel: "npm",
    repo: "https://github.com/asif-jalil/scroll-carousel-react",
    image: "/images/oss/scroll-carousel-react.webp",
  },
  {
    name: "YouTube Thumbnail Downloader",
    description:
      "A Chrome extension to grab the thumbnail from any YouTube video in one click.",
    language: "TypeScript",
    stars: 12,
    href: "https://chromewebstore.google.com/detail/youtube-thumbnail-downloa/aheaidffiphllmnieooeldgcpookehlk",
    linkLabel: "Chrome Store",
    repo: "https://github.com/asif-jalil/yt-thumbnail-downloader-extension",
    image: "/images/oss/yt-thumbnail.webp",
  },
  {
    name: "Placeholder Image Maker",
    description:
      "A free tool to generate temporary placeholder images for mockups and marketplace submissions.",
    language: "TypeScript",
    stars: 7,
    href: "https://placeholder.asif.pw",
    linkLabel: "Live",
    repo: "https://github.com/asif-jalil/placeholder-image-maker",
    image: "/images/oss/placeholder.webp",
  },
];
