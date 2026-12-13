"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
  "Full-stack Engineer",
  "Product Engineer",
  "Systems Builder",
  "Interface Engineer",
];

const HeroRole = () => {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener("change", onChange);

    if (media.matches) {
      return () => media.removeEventListener("change", onChange);
    }

    const interval = window.setInterval(
      () => setIndex((value) => (value + 1) % roles.length),
      3200,
    );

    return () => {
      window.clearInterval(interval);
      media.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <div className="mt-1 h-[20px] overflow-hidden">
      {reduced ? (
        <p className="font-mono text-[13px] text-copy">{roles[0]}</p>
      ) : (
        <AnimatePresence mode="wait">
          <motion.p
            key={roles[index]}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="font-mono text-[13px] text-copy"
          >
            {roles[index]}
          </motion.p>
        </AnimatePresence>
      )}
    </div>
  );
};

export default HeroRole;
