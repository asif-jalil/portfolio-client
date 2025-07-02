import portfolioImg from "./portfolioImg.js";

const { work7, work8, work9, work21, work22, work23, work24 } = portfolioImg;

const portfolioData = [
  {
    id: 1,
    name: "Mailbluster",
    description:
      "Worked on web application development for Mailbluster, an email marketing SaaS platform, focusing on developer APIs, application security, and core feature implementation.",
    technologies: [
      "Javascript",
      "React JS",
      "Next JS",
      "Node JS",
      "Express JS",
      "Nest JS",
      "MySQL",
    ],
    live: "https://app.mailbluster.com",
    img: work21,
    scrollTime: 3,
    featured: true,
    filter: { web: "Web Application" },
  },
  {
    id: 2,
    name: "Scroll Carousel",
    description:
      "Contributed to developing and maintaining a lightweight content slider that responds to window scroll events.",
    technologies: ["Javascript"],
    live: "https://asif-jalil.github.io/scroll-carousel-website",
    github: "https://github.com/asif-jalil/scroll-carousel",
    img: work22,
    scrollTime: 2.5,
    featured: true,
    filter: { jsapp: "JS Application" },
  },
  {
    id: 3,
    name: "Placeholder Maker",
    description:
      "Built and maintained a tool for generating temporary image placeholders used in marketplace submissions.",
    technologies: ["React JS", "Next JS"],
    live: "https://placeholder.asif.pw/",
    github: "https://github.com/asif-jalil/placeholder-image-maker",
    img: work23,
    scrollTime: 0.5,
    featured: true,
    filter: { jsapp: "JS Application" },
  },
  {
    id: 4,
    name: "Youtube Thumbnail Downloader",
    description:
      "Designed and implemented a Chrome extension to enable downloading YouTube video thumbnails from various pages.",
    technologies: ["Extension", "React JS"],
    live: "https://chromewebstore.google.com/detail/youtube-thumbnail-downloa/aheaidffiphllmnieooeldgcpookehlk",
    github: "https://github.com/asif-jalil/yt-thumbnail-downloader-extension",
    img: work24,
    scrollTime: 0.5,
    featured: true,
    filter: { extension: "Chrome Extension" },
  },
  {
    id: 6,
    name: "Weather App",
    description:
      "Using free API, a weather app is made. Also localhost is used for save weather history.",
    technologies: ["Javascript", "Rest API", "Localhost", "HTML", "CSS"],
    github: "https://github.com/asif-jalil/weather-app",
    live: "https://asif-jalil.github.io/weather-app/",
    img: work7,
    scrollTime: 0.2,
    featured: false,
    filter: { jsapp: "JS Application" },
  },
  {
    id: 7,
    name: "Sticky Note",
    description:
      "A TODO application to take notes. CRUD is applied here using localhost. There is also used moment js for creation time.",
    technologies: ["Javascript", "Localhost", "HTML", "CSS"],
    github: "https://github.com/asif-jalil/sticky-note",
    live: "https://asif-jalil.github.io/sticky-note/",
    img: work8,
    scrollTime: 0.2,
    featured: false,
    filter: { jsapp: "JS Application" },
  },
  {
    id: 8,
    name: "Digital Clock",
    description: "Simple digital clock using Javascript and HTML CSS",
    technologies: ["Javascript", "HTML", "CSS"],
    github: "https://github.com/asif-jalil/vanila-js-digital-clock",
    live: "https://asif-jalil.github.io/vanila-js-digital-clock/",
    img: work9,
    scrollTime: 0.2,
    featured: false,
    filter: { jsapp: "JS Application" },
  },
];

export default portfolioData;

// {
//   id: 12,
//   name: "",
//   description: "",
//   features: [],
//   technologies: [],
//   github: "",
//   live: "",
//   img: work9,
//   scrollTime: 0.2,
//   featured: false,
//   filter: { htmltemplate: "HTML Template" },
// },
