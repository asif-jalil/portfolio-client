export type ProcessStep = {
  id: number;
  index: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    index: "1",
    title: "Discovery & Strategy",
    description:
      "We align on your goals, audience, and the outcome that matters — before building anything.",
  },
  {
    id: 2,
    index: "2",
    title: "Planning & Prototyping",
    description:
      "I map the scope and prototype the key screens so you can shape the direction early.",
  },
  {
    id: 3,
    index: "3",
    title: "Build & Launch",
    description:
      "Clean, tested iterations with regular check-ins — then we ship it live.",
  },
  {
    id: 4,
    index: "4",
    title: "Support & Scale",
    description:
      "After launch I refine, fix, and add features so it grows with your business.",
  },
];
