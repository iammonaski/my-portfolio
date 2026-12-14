"use client";

import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { Fragment } from "react";

type ScrollRevealTextProps = {
  text: string;
  className?: string;
};

const DIM_OPACITY = 0.24;
// Page scroll distance (px) over which the sentence reaches full ink.
const REVEAL_DISTANCE = 200;

/**
 * Renders dimmed on load, then brightens word by word as the page scrolls, and
 * dims again in reverse on the way back up.
 *
 * Progress is bound to page scroll, so it is always dim on a fresh load and
 * completes within the first wheel or two instead of still running while the
 * section leaves the screen. Each word owns a slice of that progress, so the
 * fill sweeps left to right through the sentence.
 *
 * Reduced motion is handled in CSS (`motion-reduce:opacity-100!`) so the text
 * is rendered at full strength from the first paint, with no flash.
 */
const ScrollRevealText = ({ text, className = "" }: ScrollRevealTextProps) => {
  const { scrollY } = useScroll();
  const reveal = useTransform(scrollY, [0, REVEAL_DISTANCE], [0, 1], {
    clamp: true,
  });

  const words = text.split(" ");

  return (
    <p className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.12);

        return (
          <Fragment key={`${word}-${index}`}>
            <Word progress={reveal} range={[start, end]}>
              {word}
            </Word>
            {index < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </p>
  );
};

type WordProps = {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
};

const Word = ({ children, progress, range }: WordProps) => {
  const opacity = useTransform(progress, range, [DIM_OPACITY, 1]);

  return (
    <motion.span
      className="inline-block motion-reduce:opacity-100!"
      style={{ opacity }}
    >
      {children}
    </motion.span>
  );
};

export default ScrollRevealText;
