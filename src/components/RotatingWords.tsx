"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function RotatingWords({
  words,
  interval = 2400,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-still")) {
      setStill(true);
      return;
    }
    if (words.length < 2) return;
    const id = setInterval(() => setI((p) => (p + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  if (still) {
    return (
      <span className={`inline-block whitespace-nowrap text-primary ${className ?? ""}`}>
        {words[0]}
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex overflow-hidden ${className ?? ""}`}
      style={{ height: "1.05em", verticalAlign: "bottom" }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          exit={{ y: "-105%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block whitespace-nowrap text-primary"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
