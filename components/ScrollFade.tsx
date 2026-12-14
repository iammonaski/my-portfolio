"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { ReactNode } from "react";

type ScrollFadeProps = {
  children: ReactNode;
  className?: string;
};

const DIM_OPACITY = 0.35;
// Starts behind the statement's word reveal and finishes soon after it.
const REVEAL_START = 120;
const REVEAL_END = 300;

/**
 * Holds a block dim on load and lifts it to full strength as the page scrolls,
 * reversing on the way back up. Paired with ScrollRevealText so the supporting
 * copy never outshines the statement above it, and finishing early enough that
 * the section is fully legible before it leaves the screen.
 *
 * Reduced motion is handled in CSS so the block renders at full strength from
 * the first paint, with no flash.
 */
const ScrollFade = ({ children, className = "" }: ScrollFadeProps) => {
  const { scrollY } = useScroll();
  const opacity = useTransform(
    scrollY,
    [REVEAL_START, REVEAL_END],
    [DIM_OPACITY, 1],
    { clamp: true },
  );

  return (
    <motion.div
      className={`${className} motion-reduce:opacity-100!`}
      style={{ opacity }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollFade;
