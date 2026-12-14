"use client";

import { motion } from "motion/react";
import { Fragment } from "react";

type SplitTextEffect = "rise" | "fade" | "blur";

type Piece = {
  opacity?: number;
  y?: number;
  filter?: string;
};

type SplitTextProps = {
  text: string;
  className?: string;
  tag?: "h1" | "h2" | "h3" | "p" | "span";
  effect?: SplitTextEffect;
  /** Delay between characters, in milliseconds. */
  delay?: number;
  /** Duration of each character's transition, in seconds. */
  duration?: number;
  /** Delay before the first character moves, in seconds. */
  startDelay?: number;
};

const EFFECTS: Record<SplitTextEffect, { hidden: Piece; visible: Piece }> = {
  rise: { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  blur: {
    hidden: { opacity: 0, filter: "blur(8px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
  },
};

/**
 * Splits text into characters and staggers their reveal with motion. Words are
 * kept in their own inline-block so lines still wrap between words, never
 * inside one. Reduced motion is handled in CSS, so the text renders at full
 * strength from the first paint.
 */
const SplitText = ({
  text,
  className = "",
  tag = "p",
  effect = "rise",
  delay = 30,
  duration = 0.8,
  startDelay = 0,
}: SplitTextProps) => {
  const Tag = tag;
  const { hidden, visible } = EFFECTS[effect];
  const words = text.split(" ");
  let characterIndex = 0;

  return (
    <Tag className={className}>
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((character, index) => {
              const characterDelay = startDelay + characterIndex * (delay / 1000);
              characterIndex += 1;

              return (
                <motion.span
                  key={`${character}-${index}`}
                  className="inline-block will-change-transform motion-reduce:transform-none! motion-reduce:opacity-100!"
                  initial={hidden}
                  animate={visible}
                  transition={{
                    delay: characterDelay,
                    duration,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {character}
                </motion.span>
              );
            })}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
};

export default SplitText;
